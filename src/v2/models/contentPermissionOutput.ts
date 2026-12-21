import { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { ContentPermissionPrincipalSchema } from './contentPermissionPrincipal';

/** A single direct-permission entry on a content item. */
export const ContentPermissionOutputSchema = apiObject({
  /** The operation the permission grants. */
  operation: openEnum(['read', 'update']),
  principal: ContentPermissionPrincipalSchema,
  /** ISO-8601 timestamp of when the permission was created. */
  createdAt: z.coerce.date().optional(),
  /** Atlassian Account ID of the user who created the permission entry. */
  createdBy: z.string().optional(),
  /** Deprecated alias for `createdBy`. Use `createdBy` instead. */
  createdByAaid: z.string().optional(),
});

export type ContentPermissionOutput = z.infer<typeof ContentPermissionOutputSchema>;
