import { z } from 'zod';

export const GetParentGroupsByGroupNameSchema = z.object({
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  groupName: z.string().optional(),
  limit: z.number().optional(),
  start: z.number().optional(),
});

export type GetParentGroupsByGroupName = z.input<typeof GetParentGroupsByGroupNameSchema>;
