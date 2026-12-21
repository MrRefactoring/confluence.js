import { z } from 'zod';
import { apiObject } from '#/core';

export const SpaceColorSchemeTypeModelSchema = apiObject({
  type: z.string().optional(),
});

export type SpaceColorSchemeTypeModel = z.infer<typeof SpaceColorSchemeTypeModelSchema>;
