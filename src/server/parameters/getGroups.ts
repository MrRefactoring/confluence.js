import { z } from 'zod';

export const GetGroupsSchema = z.object({
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  limit: z.number().optional(),
  start: z.number().optional(),
});

export type GetGroups = z.input<typeof GetGroupsSchema>;
