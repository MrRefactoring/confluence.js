import { z } from 'zod';
import { apiObject } from '#/core';

export const ReferenceHistorySchema = apiObject({
  idProperties: z.record(z.string(), z.any()).nullish(),
  expanded: z.boolean().optional(),
});

export type ReferenceHistory = z.infer<typeof ReferenceHistorySchema>;
