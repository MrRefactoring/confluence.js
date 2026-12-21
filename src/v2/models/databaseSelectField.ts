import type { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { DatabaseSelectFieldSettingsSchema } from './databaseSelectFieldSettings';
import { DatabaseFieldBaseSchema } from './databaseFieldBase';

/** @experimental */
export const DatabaseSelectFieldSchema = apiObject(DatabaseFieldBaseSchema.shape).extend({
  type: openEnum(['select']),
  settings: DatabaseSelectFieldSettingsSchema,
});

/** @experimental */
export type DatabaseSelectField = z.infer<typeof DatabaseSelectFieldSchema>;
