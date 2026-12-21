import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

export const DetailedInvocationRequestSchema = apiObject({
  headers: z.record(z.string(), z.any()).nullish(),
  body: z.string().optional(),
  method: openEnum(['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'HEAD']).optional(),
  url: z.string().optional(),
});

export type DetailedInvocationRequest = z.infer<typeof DetailedInvocationRequestSchema>;
