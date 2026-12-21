import type { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { DatabaseEmptyFieldSettingsSchema } from './databaseEmptyFieldSettings';
import { DatabaseFieldBaseSchema } from './databaseFieldBase';

/** @experimental */
export const DatabaseAttachmentFieldSchema = apiObject(DatabaseFieldBaseSchema.shape).extend({
  type: openEnum(['attachment']),
  settings: DatabaseEmptyFieldSettingsSchema,
});

/** @experimental */
export type DatabaseAttachmentField = z.infer<typeof DatabaseAttachmentFieldSchema>;
