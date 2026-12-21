import { z } from 'zod';

export const GetGroupSchema = z.object({
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  groupName: z.string(),
});

export type GetGroup = z.input<typeof GetGroupSchema>;
