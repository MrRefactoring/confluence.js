import { z } from 'zod';
import { SpacePermissionsForSubjectSchema } from '../models';

export const SetPermissionsSchema = z.object({
  body: z.array(SpacePermissionsForSubjectSchema).optional(),
});

export type SetPermissions = z.input<typeof SetPermissionsSchema>;
