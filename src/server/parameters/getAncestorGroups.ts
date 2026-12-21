import { z } from 'zod';

export const GetAncestorGroupsSchema = z.object({
  groupName: z.string(),
  limit: z.number().optional(),
  start: z.number().optional(),
});

export type GetAncestorGroups = z.input<typeof GetAncestorGroupsSchema>;
