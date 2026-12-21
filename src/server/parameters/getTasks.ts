import { z } from 'zod';

export const GetTasksSchema = z.object({
  /** Comma separated list of properties to expand on the tasks. */
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  /** The limit of the number of items to return, this may be restricted by fixed system limits */
  limit: z.number().optional(),
  /** The start point of the collection to return. */
  start: z.number().optional(),
});

export type GetTasks = z.input<typeof GetTasksSchema>;
