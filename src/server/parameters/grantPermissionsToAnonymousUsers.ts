import { z } from 'zod';
import { OperationDescriptionSchema } from '../models';

export const GrantPermissionsToAnonymousUsersSchema = z.object({
  body: z.array(OperationDescriptionSchema).optional(),
});

export type GrantPermissionsToAnonymousUsers = z.input<typeof GrantPermissionsToAnonymousUsersSchema>;
