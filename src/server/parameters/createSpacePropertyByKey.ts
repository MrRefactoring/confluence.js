import { z } from 'zod';
import { JsonSpacePropertySchema } from '../models';

export const CreateSpacePropertyByKeySchema = z.object({
  spaceKey: z.string(),
  /** Property key of the property to be created */
  key: z.string(),
  body: JsonSpacePropertySchema.optional(),
});

export type CreateSpacePropertyByKey = z.input<typeof CreateSpacePropertyByKeySchema>;
