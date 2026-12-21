import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

/** A group to restrict. Only the group ID is required. */
export const ContentRestrictionGroupInputSchema = apiObject({
  /** The ID of the group. */
  id: z.string(),
  /** Optional group type. If supplied, use `group`. */
  type: openEnum(['group']).optional(),
});

export type ContentRestrictionGroupInput = z.infer<typeof ContentRestrictionGroupInputSchema>;
