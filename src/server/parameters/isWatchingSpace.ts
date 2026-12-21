import { z } from 'zod';
import { UserKeySchema } from '../models';

export const IsWatchingSpaceSchema = z.object({
  spaceKey: z.string(),
  /** An optional content type to check for watching state. */
  contentType: z.string().optional(),
  /** Userkey of the user to check for watching state. */
  key: UserKeySchema.optional(),
  /** Username of the user to check for watching state. */
  username: z.string().optional(),
});

export type IsWatchingSpace = z.input<typeof IsWatchingSpaceSchema>;
