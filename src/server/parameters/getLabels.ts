import { z } from 'zod';

export const GetLabelsSchema = z.object({
  /** The spaceKey to restrict by. */
  spaceKey: z.string().optional(),
  /** The owner of the labels. */
  owner: z.string().optional(),
  /** The start point of the collection to return. */
  start: z.number().optional(),
  /** The limit of the number of labels to return, this may be restricted by fixed system limit. */
  limit: z.number().optional(),
  /** The namespace of the labels. */
  namespace: z.string().optional(),
  /** The name of the label (excluding any prefix) */
  labelName: z.string().optional(),
});

export type GetLabels = z.input<typeof GetLabelsSchema>;
