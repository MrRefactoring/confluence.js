import type { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { DatabaseTextFieldSettingsSchema } from './databaseTextFieldSettings';
import { DatabaseFieldBaseSchema } from './databaseFieldBase';

/** @experimental */
export const DatabaseTextFieldSchema = apiObject(DatabaseFieldBaseSchema.shape).extend({
  type: openEnum(['text']),
  settings: DatabaseTextFieldSettingsSchema,
});

/** @experimental */
export type DatabaseTextField = z.infer<typeof DatabaseTextFieldSchema>;
