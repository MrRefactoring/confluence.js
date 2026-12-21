import { z } from 'zod';

export const GetRecentLabelsSchema = z.object({
  /** The limit of the number of labels to return, this may be restricted by fixed system limits */
  limit: z.number().optional(),
  /** The start point of the collection to return. */
  start: z.number().optional(),
});

export type GetRecentLabels = z.input<typeof GetRecentLabelsSchema>;
