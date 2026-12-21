import { z } from 'zod';
import { OperationDescriptionSchema } from '../models';

export const RevokePermissionsFromGroupSchema = z.object({
  /** The name of the group to look up. */
  groupName: z.string(),
  body: z.array(OperationDescriptionSchema).optional(),
});

export type RevokePermissionsFromGroup = z.input<typeof RevokePermissionsFromGroupSchema>;
