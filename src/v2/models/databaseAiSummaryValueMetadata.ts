import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

/** @experimental */
export const DatabaseAiSummaryValueMetadataSchema = apiObject({
  /** ISO 8601 timestamp. */
  lastUpdatedAt: z.string().nullable(),
  lastUpdatedBy: openEnum(['ai', 'user']).nullable(),
  lastUpdatedUserAccountId: z.string().nullable(),
});

/** @experimental */
export type DatabaseAiSummaryValueMetadata = z.infer<typeof DatabaseAiSummaryValueMetadataSchema>;
