import { z } from 'zod';

export const DeleteContentPropertySchema = z.object({
  id: z.string(),
  /** The key of the content property. Required. */
  key: z.string(),
});

export type DeleteContentProperty = z.input<typeof DeleteContentPropertySchema>;
