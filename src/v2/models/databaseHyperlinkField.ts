import type { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { DatabaseEmptyFieldSettingsSchema } from './databaseEmptyFieldSettings';
import { DatabaseFieldBaseSchema } from './databaseFieldBase';

/** @experimental */
export const DatabaseHyperlinkFieldSchema = apiObject(DatabaseFieldBaseSchema.shape).extend({
  type: openEnum(['hyperlink']),
  settings: DatabaseEmptyFieldSettingsSchema,
});

/** @experimental */
export type DatabaseHyperlinkField = z.infer<typeof DatabaseHyperlinkFieldSchema>;
