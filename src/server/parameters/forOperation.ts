import { z } from 'zod';

export const ForOperationSchema = z.object({
  /** Key of the operation. */
  operationKey: z.string(),
  /** Aa comma separated list of properties to expand on the content properties. Default value: group. */
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  /** Pagination limit. */
  limit: z.number().optional(),
  /** Pagination start. */
  start: z.number().optional(),
  id: z.string(),
});

export type ForOperation = z.input<typeof ForOperationSchema>;
