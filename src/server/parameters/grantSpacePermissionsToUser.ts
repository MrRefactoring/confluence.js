import { z } from 'zod';
import { OperationDescriptionSchema } from '../models';

export const GrantSpacePermissionsToUserSchema = z.object({
  spaceKey: z.string(),
  userKey: z.string(),
  body: z.array(OperationDescriptionSchema).optional(),
});

export type GrantSpacePermissionsToUser = z.input<typeof GrantSpacePermissionsToUserSchema>;
