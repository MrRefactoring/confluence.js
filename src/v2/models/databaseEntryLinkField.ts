import type { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { DatabaseEmptyFieldSettingsSchema } from './databaseEmptyFieldSettings';
import { DatabaseFieldBaseSchema } from './databaseFieldBase';

/** @experimental */
export const DatabaseEntryLinkFieldSchema = apiObject(DatabaseFieldBaseSchema.shape).extend({
  type: openEnum(['entryLink']),
  settings: DatabaseEmptyFieldSettingsSchema,
});

/** @experimental */
export type DatabaseEntryLinkField = z.infer<typeof DatabaseEntryLinkFieldSchema>;
