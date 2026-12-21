import { z } from 'zod';

export const GetAncestorGroupsByGroupNameSchema = z.object({
  groupName: z.string().optional(),
  limit: z.number().optional(),
  start: z.number().optional(),
});

export type GetAncestorGroupsByGroupName = z.input<typeof GetAncestorGroupsByGroupNameSchema>;
