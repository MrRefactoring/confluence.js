import type { z } from 'zod';
import { apiObject } from '#/core';
import { PageResponseObjectSchema } from './pageResponseObject';

export const RestrictionsSchema = apiObject({
  user: PageResponseObjectSchema.nullish(),
  group: PageResponseObjectSchema.nullish(),
});

export type Restrictions = z.infer<typeof RestrictionsSchema>;
