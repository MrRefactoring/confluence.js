import { z } from 'zod';

export const GetMembersByGroupNameSchema = z.object({
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  groupName: z.string().optional(),
  limit: z.number().optional(),
  start: z.number().optional(),
});

export type GetMembersByGroupName = z.input<typeof GetMembersByGroupNameSchema>;
