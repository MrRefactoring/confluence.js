import { z } from 'zod';
import { apiObject } from '#/core';
import { ContentRestrictionUpdateSchema } from './contentRestrictionUpdate';
import { GenericLinksSchema } from './genericLinks';

/**
 * Restrictions to add or update. Supply at least one entry and at most one entry per operation. Both the results
 * wrapper and a plain array are accepted.
 */
export const ContentRestrictionAddOrUpdateArraySchema = z.union([
  apiObject({
    results: z.array(ContentRestrictionUpdateSchema),
    start: z.number().optional(),
    limit: z.number().optional(),
    size: z.number().optional(),
    restrictionsHash: z.string().optional(),
    _links: GenericLinksSchema.optional(),
  }),
  z.array(ContentRestrictionUpdateSchema),
]);

export type ContentRestrictionAddOrUpdateArray = z.infer<typeof ContentRestrictionAddOrUpdateArraySchema>;
