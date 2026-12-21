import { z } from 'zod';
import type { AttachmentInput } from '#/core';

export const CreateAttachmentsSchema = z.object({
  /** (optional) a comma separated list of properties to expand on the Attachments returned. Optional. */
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  /** The id of the content the attachment is on. */
  id: z.string(),
  /** (optional) allows to upload an attachment with an existing filename. */
  allowDuplicated: z.boolean().optional(),
  /** A string containing the status of the attachments content container, supports current or draft, defaults to current */
  status: z.string().optional(),
  attachments: z.custom<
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

export type CreateAttachments = z.input<typeof CreateAttachmentsSchema>;
