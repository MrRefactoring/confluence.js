import { z } from 'zod';

export const GetMembersSchema = z.object({
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  groupName: z.string(),
  limit: z.number().optional(),
  start: z.number().optional(),
});

export type GetMembers = z.input<typeof GetMembersSchema>;
