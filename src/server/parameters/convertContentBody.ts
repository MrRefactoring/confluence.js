import { z } from 'zod';
import { ContentBodySchema } from '../models';

export const ConvertContentBodySchema = z.object(ContentBodySchema.shape).extend({
  /**
   * A comma separated list of properties to expand on the content. Default value:
   * <code>body.storage,history,space,version,ancestors</code>
   */
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  /** The representation to convert to. */
  to: z.string(),
});

export type ConvertContentBody = z.input<typeof ConvertContentBodySchema>;
