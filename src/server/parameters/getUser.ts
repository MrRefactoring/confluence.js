import { z } from 'zod';

export const GetUserSchema = z.object({
  /** Properties to expand on the user. */
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  /** Userkey of the user to request from this resource. */
  key: z.string().optional(),
  /** UserName of the user to create the new watcher for. */
  username: z.string().optional(),
});

export type GetUser = z.input<typeof GetUserSchema>;
