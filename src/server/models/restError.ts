import { z } from 'zod';
import { apiObject } from '#/core';
import { ValidationResultSchema } from './validationResult';

export const RestErrorSchema = apiObject({
  statusCode: z.number().optional(),
  data: ValidationResultSchema.nullish(),
  message: z.string().optional(),
  reason: z.string().optional(),
});

export type RestError = z.infer<typeof RestErrorSchema>;
