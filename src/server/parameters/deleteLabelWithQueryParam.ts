import { z } from 'zod';

export const DeleteLabelWithQueryParamSchema = z.object({
  /** The name of the label to be removed from the content */
  name: z.string().optional(),
  id: z.string(),
});

export type DeleteLabelWithQueryParam = z.input<typeof DeleteLabelWithQueryParamSchema>;
