import { z } from 'zod';
import { SpacePermissionsForSubjectSchema } from '../models';

export const SetSpacePermissionsSchema = z.object({
  spaceKey: z.string(),
  body: z.array(SpacePermissionsForSubjectSchema).optional(),
});

export type SetSpacePermissions = z.input<typeof SetSpacePermissionsSchema>;
