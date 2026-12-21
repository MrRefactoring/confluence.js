import { z } from 'zod';
import type { AttachmentInput } from '#/core';

export const UpdateAttachmentDataSchema = z.object({
  /** The id of the attachment to upload the new file for. */
  attachmentId: z.string(),
  /** The id of the content the attachment is on. */
  id: z.string(),
  attachment: z.custom<
    | (AttachmentInput & {
      minorEdit?: boolean;
      comment?: string;
    })
    | (AttachmentInput & {
      minorEdit?: boolean;
      comment?: string;
    })[]
  >(),
});

export type UpdateAttachmentData = z.input<typeof UpdateAttachmentDataSchema>;
