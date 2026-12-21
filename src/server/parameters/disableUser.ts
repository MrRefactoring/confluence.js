import { z } from 'zod';

export const DisableUserSchema = z.object({
  /** The username identifying the given user */
  username: z.string(),
});

export type DisableUser = z.input<typeof DisableUserSchema>;
