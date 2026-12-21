import { z } from 'zod';
import { SpaceColorSchemeTypeModelSchema } from '../models';

export const UpdateColorSchemeTypeSchema = z.object(SpaceColorSchemeTypeModelSchema.shape).extend({
  /** Space key of the space to update color scheme type for. */
  spaceKey: z.string(),
});

export type UpdateColorSchemeType = z.input<typeof UpdateColorSchemeTypeSchema>;
