import { z } from 'zod';

export const DeleteContentHistorySchema = z.object({
  id: z.string(),
  /** Version number starts from 1 up to current version. */
  versionNumber: z.number(),
});

export type DeleteContentHistory = z.input<typeof DeleteContentHistorySchema>;
