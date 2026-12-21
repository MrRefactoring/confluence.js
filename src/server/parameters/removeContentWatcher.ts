import { z } from 'zod';
import { UserKeySchema } from '../models';

export const RemoveContentWatcherSchema = z.object({
  /** Id of the content. */
  contentId: z.string(),
  /** Userkey of the user to check for watching state. */
  key: UserKeySchema.optional(),
  /** Username of the user to check for watching state. */
  username: z.string().optional(),
});

export type RemoveContentWatcher = z.input<typeof RemoveContentWatcherSchema>;
