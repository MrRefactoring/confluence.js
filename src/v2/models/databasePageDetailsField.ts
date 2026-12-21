import type { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { DatabasePageDetailsFieldSettingsSchema } from './databasePageDetailsFieldSettings';
import { DatabaseFieldBaseSchema } from './databaseFieldBase';

/** @experimental */
export const DatabasePageDetailsFieldSchema = apiObject(DatabaseFieldBaseSchema.shape).extend({
  type: openEnum(['pageDetails']),
  settings: DatabasePageDetailsFieldSettingsSchema,
});

/** @experimental */
export type DatabasePageDetailsField = z.infer<typeof DatabasePageDetailsFieldSchema>;
