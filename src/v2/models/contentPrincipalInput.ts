import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

/** Identifies a user or group to assign a permission to. */
export const ContentPrincipalInputSchema = apiObject({
  /** The type of principal. */
  principalType: openEnum(['user', 'group']),
  /** The identifier of the principal. For users, this is the Atlassian Account ID; for groups, this is the group ID. */
  principalId: z.string(),
});

export type ContentPrincipalInput = z.infer<typeof ContentPrincipalInputSchema>;
