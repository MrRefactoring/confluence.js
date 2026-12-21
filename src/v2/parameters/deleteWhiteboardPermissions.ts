import { z } from 'zod';
import { openEnum } from '#/core';

export const DeleteWhiteboardPermissionsSchema = z.object({
  /** The ID of the whiteboard. */
  id: z.number(),
  /** Filter by operation. Must be provided together with `principal-type` and `principal-id`. */
  operation: openEnum(['read', 'update']).optional(),
  /** Filter by principal type. Must be provided together with `principal-id`. */
  principalType: openEnum(['user', 'group']).optional(),
  /** Filter by principal ID. Must be provided together with `principal-type`. */
  principalId: z.string().optional(),
  /**
   * If `false` (default), the request is rejected when it would remove the calling user's own edit access. Set to
   * `true` to allow the operation even when it locks out the caller.
   */
  allowSelfLockout: z.boolean().optional(),
});

export type DeleteWhiteboardPermissions = z.input<typeof DeleteWhiteboardPermissionsSchema>;
