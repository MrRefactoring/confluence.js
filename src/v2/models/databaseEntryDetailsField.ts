import type { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { DatabaseEntryDetailsFieldSettingsSchema } from './databaseEntryDetailsFieldSettings';
import { DatabaseFieldBaseSchema } from './databaseFieldBase';

/** @experimental */
export const DatabaseEntryDetailsFieldSchema = apiObject(DatabaseFieldBaseSchema.shape).extend({
  type: openEnum(['entryDetails']),
  settings: DatabaseEntryDetailsFieldSettingsSchema,
});

/** @experimental */
export type DatabaseEntryDetailsField = z.infer<typeof DatabaseEntryDetailsFieldSchema>;
