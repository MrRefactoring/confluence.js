import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const DatabaseHyperlinkItemSchema = apiObject({
  url: z.string(),
  label: z.string().optional(),
});

/** @experimental */
export type DatabaseHyperlinkItem = z.infer<typeof DatabaseHyperlinkItemSchema>;
