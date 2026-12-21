import { z } from 'zod';
import { ContentRestrictionStateSchema } from '../models';

export const SetPageRestrictionStateSchema = z.object({
  /** The ID of the page. */
  id: z.number(),
  /**
   * If `false` (default), the request is rejected when it would remove the calling user's own edit access. Set to
   * `true` to allow the operation even when it locks out the caller.
   */
  allowSelfLockout: z.boolean().optional(),
  state: ContentRestrictionStateSchema,
});

export type SetPageRestrictionState = z.input<typeof SetPageRestrictionStateSchema>;
