import { z } from 'zod';
import { apiObject } from '#/core';
import { ContentRestrictionSchema } from './contentRestriction';
import { PageRequestSchema } from './pageRequest';
import { CursorSchema } from './cursor';

export const PageResponseContentRestrictionSchema = apiObject({
  results: z.array(ContentRestrictionSchema).nullish(),
  totalCount: z.number().optional(),
  pageRequest: PageRequestSchema.nullish(),
  nextCursor: CursorSchema.nullish(),
  prevCursor: CursorSchema.nullish(),
});

export type PageResponseContentRestriction = z.infer<typeof PageResponseContentRestrictionSchema>;
