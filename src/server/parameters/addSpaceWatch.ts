import { z } from 'zod';
import { UserKeySchema } from '../models';

export const AddSpaceWatchSchema = z.object({
  spaceKey: z.string(),
  /** The optional content type to delete the watcher for. */
  contentType: z.array(z.string()).optional(),
  /** UserKey of the user to create the new watcher for. */
  key: UserKeySchema.optional(),
  /** UserName of the user to create the new watcher for. */
  username: z.string().optional(),
});

export type AddSpaceWatch = z.input<typeof AddSpaceWatchSchema>;
