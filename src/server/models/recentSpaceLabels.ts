import { z } from 'zod';
import { apiObject } from '#/core';
import { LabelSchema } from './label';

export const RecentSpaceLabelsSchema = apiObject({
  results: z.array(LabelSchema).optional(),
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
});

export type RecentSpaceLabels = z.infer<typeof RecentSpaceLabelsSchema>;
