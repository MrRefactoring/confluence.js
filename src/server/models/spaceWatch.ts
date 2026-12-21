import { z } from 'zod';
import { apiObject } from '#/core';
import { UserSchema } from './user';
import { SpaceSchema } from './space';

export const SpaceWatchSchema = apiObject({
  type: z.string().optional(),
  watcher: UserSchema.nullish(),
  space: SpaceSchema.nullish(),
  contentTypes: z.array(z.string()).nullish(),
});

export type SpaceWatch = z.infer<typeof SpaceWatchSchema>;
