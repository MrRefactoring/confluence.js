import { z } from 'zod';

export const GetAttachmentsSchema = z.object({
  /** (optional) a comma separated list of properties to expand on the Attachments returned. Optional. */
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  /** (optional) filter parameter to return only the Attachment with the matching file name. */
  filename: z.string().optional(),
  /** (optional) how many items should be returned after the start index. */
  limit: z.number().optional(),
  /** (optional) the index of the first item within the result set that should be returned. */
  start: z.number().optional(),
  /** (optional) a comma separated list of properties to expand on the Attachments returned. */
  mediaType: z.union([z.string().optional(), z.array(z.string())]).optional(),
  /** The id of the content the attachment is on. */
  id: z.string(),
});

export type GetAttachments = z.input<typeof GetAttachmentsSchema>;
