import { z } from 'zod';
import { ContentRestrictionStateSchema } from '../models';

export const SetFolderRestrictionStateSchema = z.object({
  /** The ID of the folder. */
  id: z.number(),
  /**
   * If `false` (default), the request is rejected when it would remove the calling user's own edit access. Set to
   * `true` to allow the operation even when it locks out the caller.
   */
  allowSelfLockout: z.boolean().optional(),
  state: ContentRestrictionStateSchema,
});

export type SetFolderRestrictionState = z.input<typeof SetFolderRestrictionStateSchema>;
