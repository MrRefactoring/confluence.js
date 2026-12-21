import { z } from 'zod';
import { apiObject } from '#/core';

export const ReferenceContainerSummarySchema = apiObject({
  idProperties: z.record(z.string(), z.any()).nullish(),
  expanded: z.boolean().optional(),
});

export type ReferenceContainerSummary = z.infer<typeof ReferenceContainerSummarySchema>;
