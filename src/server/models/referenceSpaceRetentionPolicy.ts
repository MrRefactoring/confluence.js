import { z } from 'zod';
import { apiObject } from '#/core';

export const ReferenceSpaceRetentionPolicySchema = apiObject({
  idProperties: z.record(z.string(), z.any()).nullish(),
  expanded: z.boolean().optional(),
});

export type ReferenceSpaceRetentionPolicy = z.infer<typeof ReferenceSpaceRetentionPolicySchema>;
