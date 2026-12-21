import { z } from 'zod';
import { apiObject } from '#/core';

export const ReferenceContributorsSchema = apiObject({
  idProperties: z.record(z.string(), z.any()).nullish(),
  expanded: z.boolean().optional(),
});

export type ReferenceContributors = z.infer<typeof ReferenceContributorsSchema>;
