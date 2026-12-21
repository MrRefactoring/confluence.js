import { z } from 'zod';
import { OperationDescriptionSchema } from '../models';

export const RevokePermissionsFromAnonymousUsersSchema = z.object({
  body: z.array(OperationDescriptionSchema).optional(),
});

export type RevokePermissionsFromAnonymousUsers = z.input<typeof RevokePermissionsFromAnonymousUsersSchema>;
