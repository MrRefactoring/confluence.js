import type { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { DatabaseSourceFieldSettingsSchema } from './databaseSourceFieldSettings';
import { DatabaseFieldBaseSchema } from './databaseFieldBase';

/** @experimental */
export const DatabasePageLabelsFieldSchema = apiObject(DatabaseFieldBaseSchema.shape).extend({
  type: openEnum(['pageLabels']),
  settings: DatabaseSourceFieldSettingsSchema,
});

/** @experimental */
export type DatabasePageLabelsField = z.infer<typeof DatabasePageLabelsFieldSchema>;
