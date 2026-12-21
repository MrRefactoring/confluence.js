import { z } from 'zod';
import { UserKeySchema } from '../models';

export const RemoveSpaceWatchSchema = z.object({
  spaceKey: z.string(),
  /** The optional content type to delete the watcher for. */
  contentType: z.array(z.string()).optional(),
  /** Userkey of the user to delete the watcher for. */
  key: UserKeySchema.optional(),
  /** Username of the user to delete the watcher for. */
  username: z.string().optional(),
});

export type RemoveSpaceWatch = z.input<typeof RemoveSpaceWatchSchema>;
