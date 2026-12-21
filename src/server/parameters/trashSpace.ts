import { z } from 'zod';

export const TrashSpaceSchema = z.object({
  /** The key of the space to update. */
  spaceKey: z.string(),
});

export type TrashSpace = z.input<typeof TrashSpaceSchema>;
