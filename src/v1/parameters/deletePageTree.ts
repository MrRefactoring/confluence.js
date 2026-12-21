import { z } from 'zod';

/** @experimental */
export const DeletePageTreeSchema = z.object({
  /** The ID of the content which forms root of the page tree, to be deleted. */
  id: z.string(),
});

/** @experimental */
export type DeletePageTree = z.input<typeof DeletePageTreeSchema>;
