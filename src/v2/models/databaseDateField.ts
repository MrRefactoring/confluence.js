import type { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { DatabaseDateFieldSettingsSchema } from './databaseDateFieldSettings';
import { DatabaseFieldBaseSchema } from './databaseFieldBase';

/** @experimental */
export const DatabaseDateFieldSchema = apiObject(DatabaseFieldBaseSchema.shape).extend({
  type: openEnum(['date']),
  settings: DatabaseDateFieldSettingsSchema,
});

/** @experimental */
export type DatabaseDateField = z.infer<typeof DatabaseDateFieldSchema>;
