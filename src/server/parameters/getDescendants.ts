import { z } from 'zod';

export const GetDescendantsSchema = z.object({
  /** A comma separated list of properties to expand on the descendants. */
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  id: z.string(),
});

export type GetDescendants = z.input<typeof GetDescendantsSchema>;
