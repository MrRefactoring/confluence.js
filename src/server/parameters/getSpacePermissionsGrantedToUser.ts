import { z } from 'zod';

export const GetSpacePermissionsGrantedToUserSchema = z.object({
  spaceKey: z.string(),
  userKey: z.string(),
});

export type GetSpacePermissionsGrantedToUser = z.input<typeof GetSpacePermissionsGrantedToUserSchema>;
