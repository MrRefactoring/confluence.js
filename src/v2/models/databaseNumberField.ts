import type { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { DatabaseNumberFieldSettingsSchema } from './databaseNumberFieldSettings';
import { DatabaseFieldBaseSchema } from './databaseFieldBase';

/** @experimental */
export const DatabaseNumberFieldSchema = apiObject(DatabaseFieldBaseSchema.shape).extend({
  type: openEnum(['number']),
  settings: DatabaseNumberFieldSettingsSchema,
});

/** @experimental */
export type DatabaseNumberField = z.infer<typeof DatabaseNumberFieldSchema>;
