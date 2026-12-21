import type { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { DatabaseAiSummaryFieldSettingsSchema } from './databaseAiSummaryFieldSettings';
import { DatabaseFieldBaseSchema } from './databaseFieldBase';

/** @experimental */
export const DatabaseAiSummaryFieldSchema = apiObject(DatabaseFieldBaseSchema.shape).extend({
  type: openEnum(['aiSummary']),
  settings: DatabaseAiSummaryFieldSettingsSchema,
});

/** @experimental */
export type DatabaseAiSummaryField = z.infer<typeof DatabaseAiSummaryFieldSchema>;
