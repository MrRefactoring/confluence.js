import { z } from 'zod';

export const AddCategorySchema = z.object({
  /** A string containing the key of the space */
  spaceKey: z.string(),
  /** The name of the label to be added (do not include any prefix, team: prefix assumed) */
  labelName: z.string(),
});

export type AddCategory = z.input<typeof AddCategorySchema>;
