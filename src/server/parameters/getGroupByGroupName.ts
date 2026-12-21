import { z } from 'zod';

export const GetGroupByGroupNameSchema = z.object({
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  groupName: z.string().optional(),
});

export type GetGroupByGroupName = z.input<typeof GetGroupByGroupNameSchema>;
