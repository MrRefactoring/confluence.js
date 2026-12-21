import { z } from 'zod';
import { JsonContentPropertySchema } from '../models';

export const CreateContentPropertySchema = z.object({
  id: z.string(),
  body: JsonContentPropertySchema.optional(),
});

export type CreateContentProperty = z.input<typeof CreateContentPropertySchema>;
