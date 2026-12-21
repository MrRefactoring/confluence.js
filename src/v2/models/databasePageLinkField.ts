import type { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { DatabaseEmptyFieldSettingsSchema } from './databaseEmptyFieldSettings';
import { DatabaseFieldBaseSchema } from './databaseFieldBase';

/** @experimental */
export const DatabasePageLinkFieldSchema = apiObject(DatabaseFieldBaseSchema.shape).extend({
  type: openEnum(['pageLink']),
  settings: DatabaseEmptyFieldSettingsSchema,
});

/** @experimental */
export type DatabasePageLinkField = z.infer<typeof DatabasePageLinkFieldSchema>;
