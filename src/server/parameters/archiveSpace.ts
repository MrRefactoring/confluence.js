import { z } from 'zod';

export const ArchiveSpaceSchema = z.object({
  /** The key of the space to update. */
  spaceKey: z.string(),
});

export type ArchiveSpace = z.input<typeof ArchiveSpaceSchema>;
