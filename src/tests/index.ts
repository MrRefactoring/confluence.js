import type { PaginatedResponse } from '../core/paginatedResponse';

export function paginatedResponse<P extends { results?: readonly unknown[] }>(
  pages: readonly P[],
): PaginatedResponse<P, NonNullable<P['results']>[number]>;

export function paginatedResponse<P, T>(
  pages: readonly P[],
  getItems: (page: P) => Iterable<T>,
): PaginatedResponse<P, T>;

export function paginatedResponse<P>(pages: readonly P[], getItems?: (page: P) => Iterable<unknown>) {
  if (!pages.length) throw new RangeError('Provide at least one page');

  return Object.assign(Promise.resolve(pages[0]), {
    async *[Symbol.asyncIterator]() {
      for (const page of pages) yield* getItems ? getItems(page) : ((page as { results?: unknown[] }).results ?? []);
    },
  });
}
