import { z } from 'zod';
import { apiObject } from '#/core';

export const OperationCheckResultSchema = apiObject({
  operation: z.string().optional(),
  targetType: z.string().optional(),
});

export type OperationCheckResult = z.infer<typeof OperationCheckResultSchema>;
