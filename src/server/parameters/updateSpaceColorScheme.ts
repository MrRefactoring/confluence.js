import { z } from 'zod';
import { ColorSchemeThemeBasedModelSchema } from '../models';

export const UpdateSpaceColorSchemeSchema = z.object(ColorSchemeThemeBasedModelSchema.shape).extend({
  /** Space key of the space to set color scheme for. */
  spaceKey: z.string(),
});

export type UpdateSpaceColorScheme = z.input<typeof UpdateSpaceColorSchemeSchema>;
