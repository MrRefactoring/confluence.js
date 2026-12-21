import { z } from 'zod';

export const GetContentPropertiesSchema = z.object({
  /** A comma separated list of properties to expand on the content properties. Default value: <code>version</code>. */
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  /** The limit of the number of labels to return, this may be restricted by fixed system limits */
  limit: z.number().optional(),
  /** The start point of the collection to return. */
  start: z.number().optional(),
  id: z.string(),
});

export type GetContentProperties = z.input<typeof GetContentPropertiesSchema>;
