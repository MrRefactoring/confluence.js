import { z } from 'zod';

export const GetRelatedLabelsSchema = z.object({
  /** The start point of the collection to return. */
  start: z.number().optional(),
  /** The maximum number of related labels to return. Default to be 100. */
  limit: z.number().optional(),
  /** The name of the label (namespace prefixes permitted). */
  labelName: z.string(),
});

export type GetRelatedLabels = z.input<typeof GetRelatedLabelsSchema>;
