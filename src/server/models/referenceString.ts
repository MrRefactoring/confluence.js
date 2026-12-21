import { z } from 'zod';
import { apiObject } from '#/core';

export const ReferenceStringSchema = apiObject({
  idProperties: z.record(z.string(), z.any()).nullish(),
  expanded: z.boolean().optional(),
});

export type ReferenceString = z.infer<typeof ReferenceStringSchema>;
