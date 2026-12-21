import { z } from 'zod';

export const RestoreSpaceSchema = z.object({
  /** The key of the space to update. */
  spaceKey: z.string(),
});

export type RestoreSpace = z.input<typeof RestoreSpaceSchema>;
