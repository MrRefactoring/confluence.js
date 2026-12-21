import type { z } from 'zod';
import { apiObject } from '#/core';
import { DatabaseAiSummaryRunMetadataSchema } from './databaseAiSummaryRunMetadata';

/** @experimental */
export const DatabaseAiSummaryFieldSettingsSchema = apiObject({
  aiRunMetadata: DatabaseAiSummaryRunMetadataSchema.nullish(),
});

/** @experimental */
export type DatabaseAiSummaryFieldSettings = z.infer<typeof DatabaseAiSummaryFieldSettingsSchema>;
