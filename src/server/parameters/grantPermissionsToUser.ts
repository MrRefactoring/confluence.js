import { z } from 'zod';
import { OperationDescriptionSchema } from '../models';

export const GrantPermissionsToUserSchema = z.object({
  /** The key or username of the user to look up. */
  user: z.string(),
  body: z.array(OperationDescriptionSchema).optional(),
});

export type GrantPermissionsToUser = z.input<typeof GrantPermissionsToUserSchema>;
