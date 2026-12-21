import { z } from 'zod';

export const GetCurrentUserSchema = z.object({
  /** Properties to expand on the user. */
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
});

export type GetCurrentUser = z.input<typeof GetCurrentUserSchema>;
