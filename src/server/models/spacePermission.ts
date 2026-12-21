import { z } from 'zod';
import { apiObject } from '#/core';
import { OperationDescriptionSchema } from './operationDescription';
import { SubjectSchema } from './subject';

export const SpacePermissionSchema = apiObject({
  operation: OperationDescriptionSchema.nullish(),
  subject: SubjectSchema.nullish(),
  spaceKey: z.string().optional(),
  spaceId: z.number().optional(),
});

export type SpacePermission = z.infer<typeof SpacePermissionSchema>;
