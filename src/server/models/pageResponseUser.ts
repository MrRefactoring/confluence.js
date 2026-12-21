import { z } from 'zod';
import { apiObject } from '#/core';
import { UserSchema } from './user';
import { PageRequestSchema } from './pageRequest';
import { CursorSchema } from './cursor';

export const PageResponseUserSchema = apiObject({
  results: z.array(UserSchema).nullish(),
  totalCount: z.number().optional(),
  pageRequest: PageRequestSchema.nullish(),
  nextCursor: CursorSchema.nullish(),
  prevCursor: CursorSchema.nullish(),
});

export type PageResponseUser = z.infer<typeof PageResponseUserSchema>;
