import { z } from 'zod';

export const DeleteLabelSchema = z.object({
  id: z.string(),
  /** The name of the label to be removed from the content */
  label: z.string(),
});

export type DeleteLabel = z.input<typeof DeleteLabelSchema>;
