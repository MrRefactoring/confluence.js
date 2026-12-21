import { z } from 'zod';
import { apiObject } from '#/core';

export const MacroInstanceSchema = apiObject({
  name: z.string().optional(),
  body: z.string().optional(),
  parameters: z.record(z.string(), z.any()).nullish(),
});

export type MacroInstance = z.infer<typeof MacroInstanceSchema>;
