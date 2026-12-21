import { z } from 'zod';
import { apiObject } from '#/core';

export const MacroParameterInstanceSchema = apiObject({
  value: z.string().optional(),
});

export type MacroParameterInstance = z.infer<typeof MacroParameterInstanceSchema>;
