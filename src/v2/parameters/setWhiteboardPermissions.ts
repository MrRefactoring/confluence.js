import { z } from 'zod';
import { ContentPermissionsRequestSchema } from '../models';

export const SetWhiteboardPermissionsSchema = z.object(ContentPermissionsRequestSchema.shape).extend({
  /** The ID of the whiteboard. */
  id: z.number(),
  /**
   * If `false` (default), the request is rejected when it would remove the calling user's own edit access. Set to
   * `true` to allow the operation even when it locks out the caller.
   */
  allowSelfLockout: z.boolean().optional(),
});

export type SetWhiteboardPermissions = z.input<typeof SetWhiteboardPermissionsSchema>;
