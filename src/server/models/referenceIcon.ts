import { z } from 'zod';
import { apiObject } from '#/core';

export const ReferenceIconSchema = apiObject({
  idProperties: z.record(z.string(), z.any()).nullish(),
  expanded: z.boolean().optional(),
});

export type ReferenceIcon = z.infer<typeof ReferenceIconSchema>;
