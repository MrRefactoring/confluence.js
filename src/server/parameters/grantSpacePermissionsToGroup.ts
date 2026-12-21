import { z } from 'zod';
import { OperationDescriptionSchema } from '../models';

export const GrantSpacePermissionsToGroupSchema = z.object({
  spaceKey: z.string(),
  groupName: z.string(),
  body: z.array(OperationDescriptionSchema).optional(),
});

export type GrantSpacePermissionsToGroup = z.input<typeof GrantSpacePermissionsToGroupSchema>;
