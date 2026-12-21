import { z } from 'zod';
import { ContentPermissionsRequestSchema } from '../models';

export const AddDatabasePermissionsSchema = z.object(ContentPermissionsRequestSchema.shape).extend({
  /** The ID of the database. */
  id: z.number(),
  /**
   * If `false` (default), the request is rejected when it would remove the calling user's own edit access. Set to
   * `true` to allow the operation even when it locks out the caller.
   */
  allowSelfLockout: z.boolean().optional(),
});

export type AddDatabasePermissions = z.input<typeof AddDatabasePermissionsSchema>;
