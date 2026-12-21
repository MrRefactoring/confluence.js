import { z } from 'zod';

export const GetUserGroupsSchema = z.object({
  /** Properties to expand on the user. */
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  /** The limit of the number of users to return, this may be restricted by fixed system limits. */
  limit: z.number().optional(),
  /** The start point of the collection to return. This must be non-negative. Default value is 0. */
  start: z.number().optional(),
  /** Userkey of the user to request from this resource */
  key: z.string().optional(),
  /** UserName of the user to get the groups for. */
  username: z.string().optional(),
});

export type GetUserGroups = z.input<typeof GetUserGroupsSchema>;
