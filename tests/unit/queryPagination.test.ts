import { afterEach, expect, expectTypeOf, it, vi } from 'vitest';
import { cql, createV1Client, createV2Client, createServerClient, type CqlQuery } from '#/index';
import { paginatedResponse } from '#/tests';
import type { PageSummary, Pages } from '#/v2';
import type { UserQuery } from '#/cql';

async function collect<T>(input: AsyncIterable<T>) {
  const items: T[] = [];
  for await (const item of input) items.push(item);
  return items;
}
const config = { host: 'https://example.atlassian.net', auth: { type: 'bearer', token: 'example' } } as const;
afterEach(() => vi.unstubAllGlobals());

it('shares the eager first request and lazily follows cursors on the same host', async () => {
  const urls: URL[] = [];
  vi.stubGlobal('fetch', async (url: string) => {
    const target = new URL(url);
    urls.push(target);
    return Response.json(
      target.searchParams.has('cursor')
        ? { results: [{ id: '2' }] }
        : { results: [{ id: '1' }], _links: { next: 'https://other.invalid/?cursor=a%2Bb' } },
    );
  });
  const result = createV2Client(config).page.getPages({ limit: 1 });
  expect(result).toBeInstanceOf(Promise);
  await vi.waitFor(() => expect(urls).toHaveLength(1));
  expectTypeOf(await result).toEqualTypeOf<Pages>();
  expect((await result).results?.[0]?.id).toBe('1');
  for await (const item of result) {
    expectTypeOf(item).toEqualTypeOf<PageSummary>();
    expect(item.id).toBe('1');
    break;
  }
  expect(urls).toHaveLength(1);
  for (let i = 0; i < 2; i++) expect((await collect(result)).map(x => x.id)).toEqual(['1', '2']);
  expect(urls).toHaveLength(3);
  expect(urls[1].origin).toBe(config.host);
  expect(urls[1].searchParams.get('cursor')).toBe('a+b');
  expect(urls[1].searchParams.get('limit')).toBe('1');
});

it('stops iteration on cancellation', async () => {
  const controller = new AbortController();
  vi.stubGlobal('fetch', async () => Response.json({ results: [{ id: '1' }, { id: '2' }] }));
  const iterator = createV2Client(config).page.getPages({}, { signal: controller.signal })[Symbol.asyncIterator]();
  await iterator.next();
  controller.abort();
  await expect(iterator.next()).rejects.toMatchObject({ name: 'AbortError' });
});

it('supports offsets, custom mocks and a first-page promise', async () => {
  vi.stubGlobal('fetch', async (url: string) =>
    Response.json(
      url.includes('start=1') ? { results: [{ key: 'B' }] } : { results: [{ key: 'A' }], _links: { next: '?start=1' } },
    ),
  );
  const response = createServerClient(config).space.getSpaces();
  expect((await collect(response)).map(s => s.key)).toEqual(['A', 'B']);
  const mock = paginatedResponse([{ results: [1] }, { results: [2] }]);
  expect(await mock).toEqual({ results: [1] });
  expect(await collect(mock)).toEqual([1, 2]);
  expect(await collect(paginatedResponse([{ items: [3] }], p => p.items))).toEqual([3]);
});

it('serializes object and fluent CQL with typed operators and quoted values', async () => {
  const query = cql
    .where('type', '=', 'page')
    .and('space', 'in', ['A', 'B'])
    .and(cql.field('creator').eq(cql.currentUser()))
    .orderByDesc('lastModified');
  expect(query.toString()).toBe(
    '((type = "page") AND (space IN ("A", "B"))) AND (creator = currentUser()) ORDER BY lastModified DESC',
  );
  expect(cql({ or: [{ title: { contains: 'a"b' } }, { not: { label: 'draft' } }] }).toString()).toContain(
    'NOT (label = "draft")',
  );
  expect(cql.field('created').gte(cql.startOfDay('-7d')).toString()).toBe('created >= startOfDay("-7d")');
  expect(cql.field('space').in(cql.favouriteSpaces()).toString()).toBe('space IN favouriteSpaces()');
  expect(cql.customField('example').eq('a"b').toString()).toBe('example = "a\\"b"');
  expect(() => cql.func('x()')).toThrow();
  expect(() => cql.stringify({ or: [] })).toThrow();
  const title = cql.field('title');
  expectTypeOf(title).not.toHaveProperty('gt');
  expectTypeOf(cql.field('user').eq('a')).toExtend<UserQuery>();
  expectTypeOf(cql.field('user').eq('a')).not.toExtend<CqlQuery>();
  let sent = '';
  vi.stubGlobal('fetch', async (url: string) => {
    sent = new URL(url).searchParams.get('cql')!;
    return new Response(null, { status: 204 });
  });
  const client = createV1Client(config);
  await client.search.searchByCQL({ cql: query });
  expect(sent).toBe(query.toString());
  await client.search.searchUser({ cql: { 'user.fullname': { contains: 'Ann' } } });
  expect(sent).toBe('user.fullname ~ "Ann"');
});

it('uses a Link header cursor if the JSON response has no next link', async () => {
  const fetchPage = vi
    .fn()
    .mockResolvedValueOnce(
      Response.json(
        { results: [{ id: '1' }] },
        {
          headers: { Link: '</wiki/api/v2/pages?cursor=after>; rel="next"' },
        },
      ),
    )
    .mockResolvedValueOnce(Response.json({ results: [{ id: '2' }] }));
  vi.stubGlobal('fetch', fetchPage);
  const pages = await collect(createV2Client(config).page.getPages());
  expect(pages.map(page => page.id)).toEqual(['1', '2']);
  expect(fetchPage.mock.calls[1][0]).toContain('cursor=after');
});

it('encodes Connect property keys and sends JSON values', async () => {
  const fetchPage = vi.fn().mockResolvedValue(new Response(null, { status: 204 }));
  vi.stubGlobal('fetch', fetchPage);
  await createV1Client(config).connectProperties.setAppProperty({
    addonKey: 'example',
    propertyKey: 'a/b',
    body: [1, 2],
  });
  expect(fetchPage.mock.calls[0][0]).toContain('/properties/a%2Fb');
  expect(fetchPage.mock.calls[0][1].body).toBe('[1,2]');
});
