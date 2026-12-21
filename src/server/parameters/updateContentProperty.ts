import { z } from 'zod';
import { JsonContentPropertySchema } from '../models';

export const UpdateContentPropertySchema = z.object({
  /** A comma separated list of properties to expand on the content properties. Default value: <code>version</code>. */
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  id: z.string(),
  /** The key of the content property. Required. */
  key: z.string(),
  body: JsonContentPropertySchema.optional(),
});

export type UpdateContentProperty = z.input<typeof UpdateContentPropertySchema>;
