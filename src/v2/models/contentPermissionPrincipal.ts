import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

/** A user or group principal on a content permission entry. */
export const ContentPermissionPrincipalSchema = apiObject({
  /** The type of principal. */
  principalType: openEnum(['user', 'group']),
  /** The identifier of the principal. For users, this is the Atlassian Account ID; for groups, this is the group ID. */
  principalId: z.string(),
});

export type ContentPermissionPrincipal = z.infer<typeof ContentPermissionPrincipalSchema>;
