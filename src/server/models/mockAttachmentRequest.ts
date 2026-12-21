import { z } from 'zod';
import { apiObject } from '#/core';

export const MockAttachmentRequestSchema = apiObject({
  /** The name of the multipart/form-data parameter that contains attachments must be "file". */
  file: z.string().optional(),
  /**
   * (optional) a list of "comments" matching the list of attachment data.\nIf supplied, the size of this list must
   * match the size of the fileParts list.
   */
  comment: z.string().optional(),
  /**
   * (optional) form parameter indicating whether the attachments should be "minorEdits".If "minorEdits" is set to true,
   * no notification email will be generated for that attachment.
   */
  minorEdit: z.boolean().optional(),
  /**
   * (optional) form parameter indicating whether the attachments should be "hidden".If "hidden" is set to true, no
   * notification email or activity stream will be generated for that attachment.
   */
  hidden: z.boolean().optional(),
});

export type MockAttachmentRequest = z.infer<typeof MockAttachmentRequestSchema>;
