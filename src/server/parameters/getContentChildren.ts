import { z } from 'zod';

export const GetContentChildrenSchema = z.object({
  /** A comma separated list of properties to expand on the children */
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  /** How many items should be returned after the start index */
  limit: z.number().optional(),
  /** The index of the first item within the result set that should be returned */
  start: z.number().optional(),
  id: z.string(),
  parentVersion: z.number().optional(),
});

export type GetContentChildren = z.input<typeof GetContentChildrenSchema>;
