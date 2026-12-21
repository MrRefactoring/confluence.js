import { z } from 'zod';
import { ContentSchema } from '../models';

export const UpdateContentSchema = z.object({
  asyncReconciliation: z.boolean().optional(),
  /** The conflict policy, default value: <code>abort<code> */
  conflictPolicy: z.string().optional(),
  /** The id of the content. */
  contentId: z.string(),
  /** The existing status of the content to be updated. */
  status: z.string().optional(),
  body: ContentSchema,
});

export type UpdateContent = z.input<typeof UpdateContentSchema>;
