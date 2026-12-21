import { z } from 'zod';
import { apiObject } from '#/core';

export const ReferenceUserSchema = apiObject({
  idProperties: z.record(z.string(), z.any()).nullish(),
  expanded: z.boolean().optional(),
});

export type ReferenceUser = z.infer<typeof ReferenceUserSchema>;
