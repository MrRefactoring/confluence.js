import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

export const CursorSchema = apiObject({
  cursorType: openEnum(['SPACE', 'CONTENT', 'BLOG_POST', 'COMMENT', 'SYNC', 'ATTACHMENT']).optional(),
  reverse: z.boolean().optional(),
});

export type Cursor = z.infer<typeof CursorSchema>;
