import { z } from 'zod';
import { OperationDescriptionSchema } from '../models';

export const GrantPermissionsToGroupSchema = z.object({
  /** The name of the group to look up. */
  groupName: z.string(),
  body: z.array(OperationDescriptionSchema).optional(),
});

export type GrantPermissionsToGroup = z.input<typeof GrantPermissionsToGroupSchema>;
