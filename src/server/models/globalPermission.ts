import type { z } from 'zod';
import { apiObject } from '#/core';
import { OperationDescriptionSchema } from './operationDescription';
import { SubjectSchema } from './subject';

export const GlobalPermissionSchema = apiObject({
  operation: OperationDescriptionSchema.nullish(),
  subject: SubjectSchema.nullish(),
});

export type GlobalPermission = z.infer<typeof GlobalPermissionSchema>;
