import { z } from 'zod';
import { apiObject } from '#/core';
import { OperationDescriptionSchema } from './operationDescription';

export const SpacePermissionsForSubjectSchema = apiObject({
  userKey: z.string().optional(),
  groupName: z.string().optional(),
  operations: z.array(OperationDescriptionSchema).nullish(),
});

export type SpacePermissionsForSubject = z.infer<typeof SpacePermissionsForSubjectSchema>;
