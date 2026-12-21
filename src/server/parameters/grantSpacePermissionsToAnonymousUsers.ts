import { z } from 'zod';
import { OperationDescriptionSchema } from '../models';

export const GrantSpacePermissionsToAnonymousUsersSchema = z.object({
  spaceKey: z.string(),
  body: z.array(OperationDescriptionSchema).optional(),
});

export type GrantSpacePermissionsToAnonymousUsers = z.input<typeof GrantSpacePermissionsToAnonymousUsersSchema>;
