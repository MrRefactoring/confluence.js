import { z } from 'zod';
import { apiObject } from '#/core';
import { PageRequestSchema } from './pageRequest';
import { LongTaskStatusSchema } from './longTaskStatus';
import { CursorSchema } from './cursor';
import { PageResponseLongTaskStatusSchema } from './pageResponseLongTaskStatus';

export const RestListLongTaskStatusSchema = apiObject({
  pageRequest: PageRequestSchema.nullish(),
  results: z.array(LongTaskStatusSchema).nullish(),
  nextCursor: CursorSchema.nullish(),
  prevCursor: CursorSchema.nullish(),
  pageResponse: PageResponseLongTaskStatusSchema.nullish(),
  totalCount: z.number().optional(),
  first: LongTaskStatusSchema.nullish(),
  last: LongTaskStatusSchema.nullish(),
});

export type RestListLongTaskStatus = z.infer<typeof RestListLongTaskStatusSchema>;
