import { z } from 'zod';
import { apiObject } from '#/core';
import { LongTaskStatusSchema } from './longTaskStatus';
import { PageRequestSchema } from './pageRequest';
import { CursorSchema } from './cursor';

export const PageResponseLongTaskStatusSchema = apiObject({
  results: z.array(LongTaskStatusSchema).nullish(),
  totalCount: z.number().optional(),
  pageRequest: PageRequestSchema.nullish(),
  nextCursor: CursorSchema.nullish(),
  prevCursor: CursorSchema.nullish(),
});

export type PageResponseLongTaskStatus = z.infer<typeof PageResponseLongTaskStatusSchema>;
