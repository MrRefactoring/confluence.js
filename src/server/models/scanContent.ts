import { z } from 'zod';
import { apiObject } from '#/core';
import { ContentSchema } from './content';

export const ScanContentSchema = apiObject({
  results: z.array(ContentSchema).optional(),
  totalCount: z.number().optional(),
  nextCursor: z.string().optional(),
  prevCursor: z.string().optional(),
  cursor: z.string().optional(),
  limit: z.number().optional(),
  size: z.number().optional(),
  _links: apiObject({
    base: z.string().optional(),
    context: z.string().optional(),
    self: z.string().optional(),
    next: z.string().optional(),
    prev: z.string().optional(),
  }).optional(),
});

export type ScanContent = z.infer<typeof ScanContentSchema>;
