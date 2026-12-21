import { z } from 'zod';
import { apiObject } from '#/core';

export const ReferenceRelevantViewRestrictionsSchema = apiObject({
  idProperties: z.record(z.string(), z.any()).nullish(),
  expanded: z.boolean().optional(),
});

export type ReferenceRelevantViewRestrictions = z.infer<typeof ReferenceRelevantViewRestrictionsSchema>;
