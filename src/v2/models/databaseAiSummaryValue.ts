import { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { DatabaseAdfDocumentSchema } from './databaseAdfDocument';
import { DatabaseAiSummaryValueMetadataSchema } from './databaseAiSummaryValueMetadata';

/** @experimental */
export const DatabaseAiSummaryValueSchema = apiObject({
  type: openEnum(['aiSummary']),
  plain: z.string().nullable(),
  rich: DatabaseAdfDocumentSchema,
  metadata: DatabaseAiSummaryValueMetadataSchema,
});

/** @experimental */
export type DatabaseAiSummaryValue = z.infer<typeof DatabaseAiSummaryValueSchema>;
