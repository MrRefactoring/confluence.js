import { z } from 'zod';
import { apiObject } from '#/core';

export const ReferenceObjectSchema = apiObject({
  idProperties: z.record(z.string(), z.any()).nullish(),
  expanded: z.boolean().optional(),
});

export type ReferenceObject = z.infer<typeof ReferenceObjectSchema>;
