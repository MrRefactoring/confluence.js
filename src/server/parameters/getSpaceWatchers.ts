import { z } from 'zod';

export const GetSpaceWatchersSchema = z.object({
  spaceKey: z.string(),
  limit: z.number().optional(),
  start: z.number().optional(),
});

export type GetSpaceWatchers = z.input<typeof GetSpaceWatchersSchema>;
