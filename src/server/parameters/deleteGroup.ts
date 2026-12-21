import { z } from 'zod';

export const DeleteGroupSchema = z.object({
  /** The group name to be deleted */
  groupName: z.string(),
});

export type DeleteGroup = z.input<typeof DeleteGroupSchema>;
