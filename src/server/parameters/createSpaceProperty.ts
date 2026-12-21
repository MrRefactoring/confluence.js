import { z } from 'zod';
import { JsonSpacePropertySchema } from '../models';

export const CreateSpacePropertySchema = z.object(JsonSpacePropertySchema.shape).extend({
  spaceKey: z.string(),
});

export type CreateSpaceProperty = z.input<typeof CreateSpacePropertySchema>;
