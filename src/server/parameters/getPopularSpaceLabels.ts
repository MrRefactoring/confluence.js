import { z } from 'zod';

export const GetPopularSpaceLabelsSchema = z.object({
  /** A string containing the key of the space */
  spaceKey: z.string(),
  /** The limit of the number of labels to return, this may be restricted by fixed system limits */
  limit: z.number().optional(),
  /** The start point of the collection to return. */
  start: z.number().optional(),
});

export type GetPopularSpaceLabels = z.input<typeof GetPopularSpaceLabelsSchema>;
