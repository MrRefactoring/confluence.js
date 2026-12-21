import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const DatabaseAttachmentRefSchema = apiObject({
  mediaId: z.string(),
});

/** @experimental */
export type DatabaseAttachmentRef = z.infer<typeof DatabaseAttachmentRefSchema>;
