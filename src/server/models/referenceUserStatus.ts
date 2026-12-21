import { z } from 'zod';
import { apiObject } from '#/core';

export const ReferenceUserStatusSchema = apiObject({
  idProperties: z.record(z.string(), z.any()).nullish(),
  expanded: z.boolean().optional(),
});

export type ReferenceUserStatus = z.infer<typeof ReferenceUserStatusSchema>;
