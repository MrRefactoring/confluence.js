import type { z } from 'zod';
import { apiObject } from '#/core';
import { ColorSchemeModelSchema } from './colorSchemeModel';

export const ColorSchemeThemeBasedModelSchema = apiObject({
  colorSchemeModelLight: ColorSchemeModelSchema.nullish(),
  colorSchemeModelDark: ColorSchemeModelSchema.nullish(),
});

export type ColorSchemeThemeBasedModel = z.infer<typeof ColorSchemeThemeBasedModelSchema>;
