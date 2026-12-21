import { z } from 'zod';

export const DeleteSpacePropertySchema = z.object({
  /** The key of the space. */
  spaceKey: z.string(),
  /** The key of the property. */
  key: z.string(),
});

export type DeleteSpaceProperty = z.input<typeof DeleteSpacePropertySchema>;
