import { z } from 'zod';

export const DeleteUserSchema = z.object({
  /** The username identifying the given user */
  username: z.string(),
});

export type DeleteUser = z.input<typeof DeleteUserSchema>;
