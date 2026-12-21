import { z } from 'zod';
import { apiObject } from '#/core';
import { UserSchema } from './user';
import { ContentSchema, type Content, type ContentInput } from './content';

export const ContentWatchSchema = apiObject({
  watcher: UserSchema.nullish(),
  contentId: z.string().optional(),
  content: (ContentSchema as z.ZodType<Content, ContentInput>).nullish(),
});

export type ContentWatch = z.infer<typeof ContentWatchSchema>;
