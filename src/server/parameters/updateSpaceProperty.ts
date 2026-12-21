import { z } from 'zod';
import { JsonSpacePropertySchema } from '../models';

export const UpdateSpacePropertySchema = z.object({
  /** The space to find properties under. Required. */
  spaceKey: z.string(),
  /** The key of the property */
  key: z.string(),
  body: JsonSpacePropertySchema.optional(),
});

export type UpdateSpaceProperty = z.input<typeof UpdateSpacePropertySchema>;
