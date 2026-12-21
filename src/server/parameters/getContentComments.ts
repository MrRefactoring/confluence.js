import { z } from 'zod';

export const GetContentCommentsSchema = z.object({
  /** A comma separated list of properties to expand on the children */
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  /** (optional, default: "") the depth of the comments. Possible values are: "" (ROOT only), "all" */
  depth: z.string().optional(),
  /** How many items should be returned after the start index */
  limit: z.number().optional(),
  /** The index of the first item within the result set that should be returned */
  start: z.number().optional(),
  /**
   * (optional, default: "" means all) the location of the comments. Possible values are: "inline", "footer",
   * "resolved". You can define multiple location params. The results will be the comments matched by any location.
   */
  location: z.array(z.string()).optional(),
  id: z.string(),
  parentVersion: z.number().optional(),
});

export type GetContentComments = z.input<typeof GetContentCommentsSchema>;
