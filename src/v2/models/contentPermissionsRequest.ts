import { z } from 'zod';
import { apiObject } from '#/core';
import { OperationPermissionsInputSchema } from './operationPermissionsInput';

/**
 * A list of operation-grouped permission assignments.
 *
 * The resulting direct-permission set cannot exceed 500 entries. Requests that would exceed this limit return a `400`
 * response.
 */
export const ContentPermissionsRequestSchema = apiObject({
  permissions: z.array(OperationPermissionsInputSchema),
});

export type ContentPermissionsRequest = z.infer<typeof ContentPermissionsRequestSchema>;
