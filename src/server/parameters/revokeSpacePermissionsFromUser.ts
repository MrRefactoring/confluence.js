import { z } from 'zod';
import { OperationDescriptionSchema } from '../models';

export const RevokeSpacePermissionsFromUserSchema = z.object({
  spaceKey: z.string(),
  userKey: z.string(),
  body: z.array(OperationDescriptionSchema).optional(),
});

export type RevokeSpacePermissionsFromUser = z.input<typeof RevokeSpacePermissionsFromUserSchema>;
