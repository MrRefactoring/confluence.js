import { z } from 'zod';

export const GetAnonymousUserSchema = z.object({
  /** Properties to expand on the user. */
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
});

export type GetAnonymousUser = z.input<typeof GetAnonymousUserSchema>;
