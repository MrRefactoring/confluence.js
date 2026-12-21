import { z } from 'zod';
import { ContentSchema } from '../models';

export const UpdateAttachmentSchema = z.object({
  /** The id of the attachment to update. */
  attachmentId: z.string(),
  /** The id of the content the attachment is on. */
  id: z.string(),
  body: ContentSchema.optional(),
});

export type UpdateAttachment = z.input<typeof UpdateAttachmentSchema>;
