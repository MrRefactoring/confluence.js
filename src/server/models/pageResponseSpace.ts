import { z } from 'zod';
import { apiObject } from '#/core';
import { SpaceSchema } from './space';
import { PageRequestSchema } from './pageRequest';
import { CursorSchema } from './cursor';

export const PageResponseSpaceSchema = apiObject({
  results: z.array(SpaceSchema).nullish(),
  totalCount: z.number().optional(),
  pageRequest: PageRequestSchema.nullish(),
  nextCursor: CursorSchema.nullish(),
  prevCursor: CursorSchema.nullish(),
});

export type PageResponseSpace = z.infer<typeof PageResponseSpaceSchema>;
