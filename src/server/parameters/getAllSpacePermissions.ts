import { z } from 'zod';

export const GetAllSpacePermissionsSchema = z.object({
  spaceKey: z.string(),
});

export type GetAllSpacePermissions = z.input<typeof GetAllSpacePermissionsSchema>;
