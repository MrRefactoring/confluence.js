import { z } from 'zod';

export const GetPermissionsGrantedToUserSchema = z.object({
  /** The key or username of the user to look up. */
  user: z.string(),
});

export type GetPermissionsGrantedToUser = z.input<typeof GetPermissionsGrantedToUserSchema>;
