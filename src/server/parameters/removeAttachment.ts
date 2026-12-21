import { z } from 'zod';

export const RemoveAttachmentSchema = z.object({
  /** The id of the attachment to be removed. */
  attachmentId: z.string(),
  /** The id of the content the attachment is on. */
  id: z.string(),
});

export type RemoveAttachment = z.input<typeof RemoveAttachmentSchema>;
