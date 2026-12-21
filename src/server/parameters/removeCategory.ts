import { z } from 'zod';

export const RemoveCategorySchema = z.object({
  /** The key of the space to remove the category from */
  spaceKey: z.string(),
  /** The name of the category to remove */
  categoryName: z.string(),
});

export type RemoveCategory = z.input<typeof RemoveCategorySchema>;
