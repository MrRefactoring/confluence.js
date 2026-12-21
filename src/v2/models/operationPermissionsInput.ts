import { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { ContentPrincipalInputSchema } from './contentPrincipalInput';

/** A set of principals to assign a given operation permission to. */
export const OperationPermissionsInputSchema = apiObject({
  /** The operation to grant. */
  operation: openEnum(['read', 'update']),
  principals: z.array(ContentPrincipalInputSchema),
});

export type OperationPermissionsInput = z.infer<typeof OperationPermissionsInputSchema>;
