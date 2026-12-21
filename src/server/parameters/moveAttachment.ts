import { z } from 'zod';

export const MoveAttachmentSchema = z.object({
  newName: z.string().optional(),
  newContentId: z.string().optional(),
  /** The id of the attachment to upload the new file for. */
  attachmentId: z.string(),
  /** The id of the content the attachment is on. */
  id: z.string(),
});

export type MoveAttachment = z.input<typeof MoveAttachmentSchema>;
