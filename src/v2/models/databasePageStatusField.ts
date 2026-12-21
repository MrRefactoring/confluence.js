import type { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { DatabaseSourceFieldSettingsSchema } from './databaseSourceFieldSettings';
import { DatabaseFieldBaseSchema } from './databaseFieldBase';

/** @experimental */
export const DatabasePageStatusFieldSchema = apiObject(DatabaseFieldBaseSchema.shape).extend({
  type: openEnum(['pageStatus']),
  settings: DatabaseSourceFieldSettingsSchema,
});

/** @experimental */
export type DatabasePageStatusField = z.infer<typeof DatabasePageStatusFieldSchema>;
