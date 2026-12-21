import { z } from 'zod';
import { apiObject } from '#/core';

export const OperationDescriptionSchema = apiObject({
  targetType: z.string().optional(),
  operationKey: z.string().optional(),
});

export type OperationDescription = z.infer<typeof OperationDescriptionSchema>;
