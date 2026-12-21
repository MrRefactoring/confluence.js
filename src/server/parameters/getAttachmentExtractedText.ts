import { z } from 'zod';

export const GetAttachmentExtractedTextSchema = z.object({
  limit: z.number().optional(),
  attachmentId: z.string(),
  id: z.string(),
});

export type GetAttachmentExtractedText = z.input<typeof GetAttachmentExtractedTextSchema>;
