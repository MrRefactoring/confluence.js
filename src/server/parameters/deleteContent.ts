import { z } from 'zod';

export const DeleteContentSchema = z.object({
  /** The id of the content. */
  id: z.string(),
  /** The status of the content to be deleted. */
  status: z.string().optional(),
});

export type DeleteContent = z.input<typeof DeleteContentSchema>;
