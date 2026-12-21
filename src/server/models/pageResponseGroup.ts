import { z } from 'zod';
import { apiObject } from '#/core';
import { GroupSchema } from './group';
import { PageRequestSchema } from './pageRequest';
import { CursorSchema } from './cursor';

export const PageResponseGroupSchema = apiObject({
  results: z.array(GroupSchema).nullish(),
  totalCount: z.number().optional(),
  pageRequest: PageRequestSchema.nullish(),
  nextCursor: CursorSchema.nullish(),
  prevCursor: CursorSchema.nullish(),
});

export type PageResponseGroup = z.infer<typeof PageResponseGroupSchema>;
