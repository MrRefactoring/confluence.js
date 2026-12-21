import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

export const DetailedInvocationResultSchema = apiObject({
  description: z.string().optional(),
  outcome: openEnum(['ERROR', 'FAILURE', 'SUCCESS']).optional(),
});

export type DetailedInvocationResult = z.infer<typeof DetailedInvocationResultSchema>;
