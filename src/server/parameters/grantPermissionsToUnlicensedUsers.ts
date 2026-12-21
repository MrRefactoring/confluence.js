import { z } from 'zod';
import { OperationDescriptionSchema } from '../models';

export const GrantPermissionsToUnlicensedUsersSchema = z.object({
  body: z.array(OperationDescriptionSchema).optional(),
});

export type GrantPermissionsToUnlicensedUsers = z.input<typeof GrantPermissionsToUnlicensedUsersSchema>;
