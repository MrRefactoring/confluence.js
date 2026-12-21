import { z } from 'zod';

export const GetSpacePermissionsGrantedToAnonymousUsersSchema = z.object({
  spaceKey: z.string(),
});

export type GetSpacePermissionsGrantedToAnonymousUsers = z.input<
  typeof GetSpacePermissionsGrantedToAnonymousUsersSchema
>;
