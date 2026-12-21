import { z } from 'zod';
import { OperationDescriptionSchema } from '../models';

export const RevokePermissionsFromAnonymousUserSchema = z.object({
  spaceKey: z.string(),
  body: z.array(OperationDescriptionSchema).optional(),
});

export type RevokePermissionsFromAnonymousUser = z.input<typeof RevokePermissionsFromAnonymousUserSchema>;
