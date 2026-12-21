import { z } from 'zod';
import { apiObject } from '#/core';
import { OperationRestrictionSchema } from './operationRestriction';

export const RestrictionsUpdateSchema = apiObject({
  results: z.array(OperationRestrictionSchema).optional(),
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

export type RestrictionsUpdate = z.infer<typeof RestrictionsUpdateSchema>;
