import { z } from 'zod';

export const GetContentPropertySchema = z.object({
  /** A comma separated list of properties to expand on the content properties. Default value: <code>version</code>. */
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  /** The limit of the number of labels to return, this may be restricted by fixed system limits */
  limit: z.string().optional(),
  id: z.string(),
  /** The key of the content property. Required. */
  key: z.string(),
});

export type GetContentProperty = z.input<typeof GetContentPropertySchema>;
