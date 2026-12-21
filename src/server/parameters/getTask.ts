import { z } from 'zod';

export const GetTaskSchema = z.object({
  /** A comma separated list of properties to expand on the task. */
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  /** The key of the task to be returned. */
  id: z.string(),
});

export type GetTask = z.input<typeof GetTaskSchema>;
