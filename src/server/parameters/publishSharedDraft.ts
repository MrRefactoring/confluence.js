import { z } from 'zod';
import { ContentSchema } from '../models';

export const PublishSharedDraftSchema = z.object({
  /**
   * A comma separated list of properties to expand on the content. Default value:
   * <code>body.storage,history,space,version,ancestors</code>
   */
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  /** The id of the draft */
  draftId: z.string(),
  /** Only support 'draft' status for now. */
  status: z.string().optional(),
  body: ContentSchema.optional(),
});

export type PublishSharedDraft = z.input<typeof PublishSharedDraftSchema>;
