import { z } from 'zod';

export const GetContentLabelsSchema = z.object({
  /** The prefixes to filter the labels with. */
  prefix: z.array(z.string()).optional(),
  /** The limit of the number of labels to return, this may be restricted by fixed system limits */
  limit: z.number().optional(),
  /** He start point of the collection to return. */
  start: z.number().optional(),
  id: z.string(),
});

export type GetContentLabels = z.input<typeof GetContentLabelsSchema>;
