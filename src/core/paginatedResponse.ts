export type PaginatedResponse<
  Page,
  Item = Page extends { results?: readonly (infer T)[] } ? T : never,
> = Promise<Page> & AsyncIterable<Item>;

type List = { results?: readonly unknown[] | null };

export function requestPages<P extends List>(
  initial: Record<string, unknown> | undefined,
  fetchPage: (parameters: Record<string, unknown>) => Promise<P>,
  signal?: AbortSignal,
): PaginatedResponse<P, NonNullable<P['results']>[number]> {
  const params = { ...initial };
  const first = fetchPage(params);

  return Object.assign(first, {
    async *[Symbol.asyncIterator]() {
      let page = await first;
      const current = { ...params };
      const seen = new Set([String(current.cursor ?? current.start ?? 0)]);

      for (;;) {
        signal?.throwIfAborted();
        const results = page.results ?? [];

        for (const item of results) {
          signal?.throwIfAborted();
          yield item;
        }

        signal?.throwIfAborted();
        const meta = page as List & {
          _links?: { next?: string };
          totalSize?: number;
          totalCount?: number;
          start?: number;
          limit?: number;
        };
        const next = meta._links?.next;
        const query = next ? new URL(next, 'https://localhost').searchParams : undefined;
        const cursor = query?.get('cursor');
        const offset = query?.get('start');

        if (cursor) {
          current.cursor = cursor;
          delete current.start;
        } else {
          const start = meta.start ?? Number(current.start ?? 0);
          const total = meta.totalSize ?? meta.totalCount;

          if (!offset && (!results.length || total === undefined || start + results.length >= total)) return;

          const value = offset ? Number(offset) : start + results.length;

          if (!Number.isSafeInteger(value) || value <= start) throw new Error('Invalid pagination offset');

          current.start = value;
          delete current.cursor;
        }

        const token = String(current.cursor ?? current.start);

        if (seen.has(token)) throw new Error('Repeated pagination token');

        seen.add(token);
        page = await fetchPage({ ...current });
      }
    },
  });
}
