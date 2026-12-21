import { z } from 'zod';

export const EmptySpaceTrashSchema = z.object({
  /** The key of the space to update. */
  spaceKey: z.string(),
});

export type EmptySpaceTrash = z.input<typeof EmptySpaceTrashSchema>;
