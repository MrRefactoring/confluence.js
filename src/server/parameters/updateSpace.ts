import { z } from 'zod';
import { SpaceSchema } from '../models';

export const UpdateSpaceSchema = z.object(SpaceSchema.shape).extend({
  /** The key of the space to update. */
  spaceKey: z.string(),
});

export type UpdateSpace = z.input<typeof UpdateSpaceSchema>;
