import type { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { DatabaseBacklinkFieldSettingsSchema } from './databaseBacklinkFieldSettings';
import { DatabaseFieldBaseSchema } from './databaseFieldBase';

/** @experimental */
export const DatabaseBacklinkFieldSchema = apiObject(DatabaseFieldBaseSchema.shape).extend({
  type: openEnum(['backlink']),
  settings: DatabaseBacklinkFieldSettingsSchema,
});

/** @experimental */
export type DatabaseBacklinkField = z.infer<typeof DatabaseBacklinkFieldSchema>;
