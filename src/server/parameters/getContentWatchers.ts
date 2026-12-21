import { z } from 'zod';

export const GetContentWatchersSchema = z.object({
  contentId: z.string(),
  /** The limit of the number of users to return, this may be restricted by fixed system limit. */
  limit: z.number().optional(),
  /** The start point of the collection to return. */
  start: z.number().optional(),
});

export type GetContentWatchers = z.input<typeof GetContentWatchersSchema>;
