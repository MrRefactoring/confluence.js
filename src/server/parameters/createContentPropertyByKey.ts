import { z } from 'zod';
import { JsonContentPropertySchema } from '../models';

export const CreateContentPropertyByKeySchema = z.object({
  id: z.string(),
  key: z.string(),
  body: JsonContentPropertySchema.optional(),
});

export type CreateContentPropertyByKey = z.input<typeof CreateContentPropertyByKeySchema>;
