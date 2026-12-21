import { z } from 'zod';

export const RemoveUserFromGroupSchema = z.object({
  /** The group name identifying the given group. */
  groupName: z.string(),
  /** The username identifying the given user. */
  username: z.string(),
});

export type RemoveUserFromGroup = z.input<typeof RemoveUserFromGroupSchema>;
