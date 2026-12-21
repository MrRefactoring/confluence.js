import { z } from 'zod';

export const GetNestedGroupMembersByGroupNameSchema = z.object({
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  groupName: z.string().optional(),
  limit: z.number().optional(),
  start: z.number().optional(),
});

export type GetNestedGroupMembersByGroupName = z.input<typeof GetNestedGroupMembersByGroupNameSchema>;
