import { z } from 'zod';

export const GetPopularLabelsSchema = z.object({
  /** The limit of the number of labels to return, this may be restricted by fixed system limits */
  limit: z.number().optional(),
  /** The start point of the collection to return. */
  start: z.number().optional(),
});

export type GetPopularLabels = z.input<typeof GetPopularLabelsSchema>;
