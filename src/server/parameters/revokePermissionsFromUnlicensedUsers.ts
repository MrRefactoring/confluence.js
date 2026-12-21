import { z } from 'zod';
import { OperationDescriptionSchema } from '../models';

export const RevokePermissionsFromUnlicensedUsersSchema = z.object({
  body: z.array(OperationDescriptionSchema).optional(),
});

export type RevokePermissionsFromUnlicensedUsers = z.input<typeof RevokePermissionsFromUnlicensedUsersSchema>;
