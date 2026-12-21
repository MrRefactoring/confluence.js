import { z } from 'zod';
import { apiObject } from '#/core';

export const ValidationResultSchema = apiObject({
  authorized: z.boolean().optional(),
  valid: z.boolean().optional(),
  errors: z.record(z.string(), z.any()).nullish(),
  successful: z.boolean().optional(),
  allowedInReadOnlyMode: z.boolean().optional(),
});

export type ValidationResult = z.infer<typeof ValidationResultSchema>;
