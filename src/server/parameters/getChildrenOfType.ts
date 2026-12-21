import { z } from 'zod';

export const GetChildrenOfTypeSchema = z.object({
  /** A comma separated list of properties to expand on the children */
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  /** How many items should be returned after the start index */
  limit: z.number().optional(),
  /** The index of the first item within the result set that should be returned */
  start: z.number().optional(),
  id: z.string(),
  /** A content type to filter children on. */
  type: z.string(),
  parentVersion: z.number().optional(),
});

export type GetChildrenOfType = z.input<typeof GetChildrenOfTypeSchema>;
