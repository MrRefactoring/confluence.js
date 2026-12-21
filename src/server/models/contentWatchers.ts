import { z } from 'zod';
import { apiObject } from '#/core';
import { UserSchema } from './user';

export const ContentWatchersSchema = apiObject({
  results: z.array(UserSchema).optional(),
  totalCount: z.number().optional(),
  start: z.number().optional(),
  limit: z.number().optional(),
  size: z.number().optional(),
  _links: apiObject({
    base: z.string().optional(),
    context: z.string().optional(),
    self: z.string().optional(),
    next: z.string().optional(),
    prev: z.string().optional(),
  }).optional(),
});

export type ContentWatchers = z.infer<typeof ContentWatchersSchema>;
