import { z } from 'zod';
import { apiObject } from '#/core';
import { SearchResultSchema } from './searchResult';
import { PageRequestSchema } from './pageRequest';
import { CursorSchema } from './cursor';

export const SearchPageResponseSearchResultSchema = apiObject({
  results: z.array(SearchResultSchema).nullish(),
  hasMore: z.boolean().optional(),
  cqlQuery: z.string().optional(),
  pageRequest: PageRequestSchema.nullish(),
  totalSize: z.number().optional(),
  searchDuration: z.number().optional(),
  archivedResultCount: z.number().optional(),
  totalCount: z.number().optional(),
  nextCursor: CursorSchema.nullish(),
  prevCursor: CursorSchema.nullish(),
});

export type SearchPageResponseSearchResult = z.infer<typeof SearchPageResponseSearchResultSchema>;
