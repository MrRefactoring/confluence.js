import { z } from 'zod';
import { apiObject } from '#/core';
import { PageRequestSchema } from './pageRequest';
import { UserSchema } from './user';
import { CursorSchema } from './cursor';
import { PageResponseUserSchema } from './pageResponseUser';

export const RestListUserSchema = apiObject({
  pageRequest: PageRequestSchema.nullish(),
  results: z.array(UserSchema).nullish(),
  nextCursor: CursorSchema.nullish(),
  prevCursor: CursorSchema.nullish(),
  pageResponse: PageResponseUserSchema.nullish(),
  totalCount: z.number().optional(),
  first: UserSchema.nullish(),
  last: UserSchema.nullish(),
});

export type RestListUser = z.infer<typeof RestListUserSchema>;
