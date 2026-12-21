import { z } from 'zod';
import { ColorSchemeThemeBasedModelSchema } from '../models';

export const UpdateColorSchemeSchema = z.object(ColorSchemeThemeBasedModelSchema.shape);

export type UpdateColorScheme = z.input<typeof UpdateColorSchemeSchema>;
