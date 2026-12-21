import { z } from 'zod';

export const AddUserToGroupSchema = z.object({
  /** The group name identifying the given group. */
  groupName: z.string(),
  /** The username identifying the given user. */
  username: z.string(),
});

export type AddUserToGroup = z.input<typeof AddUserToGroupSchema>;
