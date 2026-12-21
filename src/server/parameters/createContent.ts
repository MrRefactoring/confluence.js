import { z } from 'zod';
import { ContentSchema } from '../models';

export const CreateContentSchema = z.object({
  /** Comma separated list of properties to expand on the content. Default value: <code>history,space,version</code> */
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  /**
   * List of Content statuses to filter results on.
   *
   * Default value: <code>[current]</code>.
   */
  status: z.string().optional(),
  body: ContentSchema,
});

export type CreateContent = z.input<typeof CreateContentSchema>;
