import { z } from 'zod';
import { apiObject } from '#/core';

export const AttachmentExtractedTextSchema = apiObject({
  extractedText: z.string().optional(),
});

export type AttachmentExtractedText = z.infer<typeof AttachmentExtractedTextSchema>;
