import { z } from 'zod';

export const EnableUserSchema = z.object({
  /** The username identifying the given user */
  username: z.string(),
});

export type EnableUser = z.input<typeof EnableUserSchema>;
