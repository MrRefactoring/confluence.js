import { z } from 'zod';

export const ByOperationSchema = z.object({
  /** A comma separated list of properties to expand on the content properties. Default value: group. */
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  id: z.string(),
});

export type ByOperation = z.input<typeof ByOperationSchema>;
