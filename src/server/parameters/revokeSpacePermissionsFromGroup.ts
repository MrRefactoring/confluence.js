import { z } from 'zod';
import { OperationDescriptionSchema } from '../models';

export const RevokeSpacePermissionsFromGroupSchema = z.object({
  spaceKey: z.string(),
  groupName: z.string(),
  body: z.array(OperationDescriptionSchema).optional(),
});

export type RevokeSpacePermissionsFromGroup = z.input<typeof RevokeSpacePermissionsFromGroupSchema>;
