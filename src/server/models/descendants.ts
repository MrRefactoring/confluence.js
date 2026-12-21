import { z } from 'zod';
import { apiObject } from '#/core';
import { ContentSchema } from './content';

export const DescendantsSchema = apiObject({
  results: z.array(ContentSchema).optional(),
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
  _expandable: z.record(z.string(), z.string()).nullish(),
});

export type Descendants = z.infer<typeof DescendantsSchema>;
