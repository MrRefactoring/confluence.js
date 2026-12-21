import { z } from 'zod';

export const GetActiveUsersSchema = z.object({
  /** Properties to expand on the user. */
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  /** The limit of the number of users to return, this may be restricted by fixed system limits. */
  limit: z.number().optional(),
  /** The start point of the collection to return. This must be non-negative. Default value is 0. */
  start: z.number().optional(),
});

export type GetActiveUsers = z.input<typeof GetActiveUsersSchema>;
