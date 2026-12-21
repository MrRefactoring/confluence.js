import { z } from 'zod';

export const GetRelatedSpaceLabelsSchema = z.object({
  /** A string containing the key of the space */
  spaceKey: z.string(),
  /** The limit of the number of labels to return, this may be restricted by fixed system limits */
  limit: z.number().optional(),
  /** The start point of the collection to return. */
  start: z.number().optional(),
  /** A string containing the name of the label */
  labelName: z.string(),
});

export type GetRelatedSpaceLabels = z.input<typeof GetRelatedSpaceLabelsSchema>;
