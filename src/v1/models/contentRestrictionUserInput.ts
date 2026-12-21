import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

/** A user to restrict. Only the Atlassian Account ID is required. */
export const ContentRestrictionUserInputSchema = apiObject({
  /** The Atlassian Account ID of the user. */
  accountId: z.string(),
  /** Optional user type. If supplied, use `known`. */
  type: openEnum(['known']).optional(),
});

export type ContentRestrictionUserInput = z.infer<typeof ContentRestrictionUserInputSchema>;
