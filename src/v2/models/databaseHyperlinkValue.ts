import { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { DatabaseHyperlinkItemSchema } from './databaseHyperlinkItem';

/** @experimental */
export const DatabaseHyperlinkValueSchema = apiObject({
  type: openEnum(['hyperlink']),
  value: z.array(DatabaseHyperlinkItemSchema).nullable(),
});

/** @experimental */
export type DatabaseHyperlinkValue = z.infer<typeof DatabaseHyperlinkValueSchema>;
