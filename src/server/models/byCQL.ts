import { z } from 'zod';
import { apiObject } from '#/core';
import { SearchResultSchema } from './searchResult';

export const ByCQLSchema = apiObject({
  results: z.array(SearchResultSchema).optional(),
  totalCount: z.number().optional(),
  start: z.number().optional(),
  limit: z.number().optional(),
  size: z.number().optional(),
  _links: apiObject({
    base: z.string().optional(),
    context: z.string().optional(),
    self: z.string().optional(),
    next: z.string().optional(),
    prev: z.string().optional(),
  }).optional(),
  cqlQuery: z.string().optional(),
  searchDuration: z.number().optional(),
  archivedResultCount: z.number().optional(),
  totalSize: z.number().optional(),
});

export type ByCQL = z.infer<typeof ByCQLSchema>;
