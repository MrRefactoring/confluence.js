import type { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { DatabaseEmptyFieldSettingsSchema } from './databaseEmptyFieldSettings';
import { DatabaseFieldBaseSchema } from './databaseFieldBase';

/** @experimental */
export const DatabaseCheckboxFieldSchema = apiObject(DatabaseFieldBaseSchema.shape).extend({
  type: openEnum(['checkbox']),
  settings: DatabaseEmptyFieldSettingsSchema,
});

/** @experimental */
export type DatabaseCheckboxField = z.infer<typeof DatabaseCheckboxFieldSchema>;
