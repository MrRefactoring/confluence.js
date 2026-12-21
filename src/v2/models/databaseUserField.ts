import type { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { DatabaseEmptyFieldSettingsSchema } from './databaseEmptyFieldSettings';
import { DatabaseFieldBaseSchema } from './databaseFieldBase';

/** @experimental */
export const DatabaseUserFieldSchema = apiObject(DatabaseFieldBaseSchema.shape).extend({
  type: openEnum(['user']),
  settings: DatabaseEmptyFieldSettingsSchema,
});

/** @experimental */
export type DatabaseUserField = z.infer<typeof DatabaseUserFieldSchema>;
