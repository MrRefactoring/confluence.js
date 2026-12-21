import { z } from 'zod';

export const GetNestedGroupMembersSchema = z.object({
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  groupName: z.string(),
  limit: z.number().optional(),
  start: z.number().optional(),
});

export type GetNestedGroupMembers = z.input<typeof GetNestedGroupMembersSchema>;
