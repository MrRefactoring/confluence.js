import { z } from 'zod';

export const RemoveAttachmentVersionSchema = z.object({
  /** The id of the attachment to be removed. */
  attachmentId: z.string(),
  /** The id of the content the attachment is on. */
  id: z.string(),
  version: z.number(),
});

export type RemoveAttachmentVersion = z.input<typeof RemoveAttachmentVersionSchema>;
