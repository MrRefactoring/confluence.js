import { z } from 'zod';

export const GetDescendantsOfTypeSchema = z.object({
  /** A comma separated list of properties to expand on the descendants. */
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  /** (optional, default: site limit) how many items should be returned after the start index. */
  limit: z.number().optional(),
  /** (optional, default: 0) the index of the first item within the result set that should be returned. */
  start: z.number().optional(),
  id: z.string(),
  /** Content type to filter descendants on. */
  type: z.string(),
});

export type GetDescendantsOfType = z.input<typeof GetDescendantsOfTypeSchema>;
