import { z } from 'zod';
import { openEnum } from '#/core';

export const GetWhiteboardPermissionsSchema = z.object({
  /** The ID of the whiteboard. */
  id: z.number(),
  /** Filter by operation (`read` or `update`). */
  operation: openEnum(['read', 'update']).optional(),
  /**
   * Filter by principal type (`user` or `group`). May be used without `principal-id` to return all permissions for that
   * type.
   */
  principalType: openEnum(['user', 'group']).optional(),
  /** Filter by principal ID. Must be provided together with `principal-type`. */
  principalId: z.string().optional(),
  /** Opaque cursor for pagination. Use the value from the previous response's `_links.next`. */
  cursor: z.string().optional(),
  /** Maximum number of permission entries to return. Must be between 1 and 250. */
  limit: z.number().optional(),
});

export type GetWhiteboardPermissions = z.input<typeof GetWhiteboardPermissionsSchema>;
