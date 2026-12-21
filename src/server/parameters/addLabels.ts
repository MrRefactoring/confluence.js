import { z } from 'zod';
import { LabelSchema } from '../models';

export const AddLabelsSchema = z.object({
  id: z.string(),
  body: LabelSchema.optional(),
});

export type AddLabels = z.input<typeof AddLabelsSchema>;
