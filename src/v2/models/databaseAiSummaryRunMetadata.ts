import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const DatabaseAiSummaryRunMetadataSchema = apiObject({
  /** Account ID of the user who last triggered the AI summary run. */
  lastAiRunUserAccountId: z.string().nullable(),
});

/** @experimental */
export type DatabaseAiSummaryRunMetadata = z.infer<typeof DatabaseAiSummaryRunMetadataSchema>;
