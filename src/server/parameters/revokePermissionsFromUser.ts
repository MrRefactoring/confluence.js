import { z } from 'zod';
import { OperationDescriptionSchema } from '../models';

export const RevokePermissionsFromUserSchema = z.object({
  /** The key or username of the user to look up. */
  user: z.string(),
  body: z.array(OperationDescriptionSchema).optional(),
});

export type RevokePermissionsFromUser = z.input<typeof RevokePermissionsFromUserSchema>;
