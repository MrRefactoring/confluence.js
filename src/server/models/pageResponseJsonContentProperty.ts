import { z } from 'zod';
import { apiObject } from '#/core';
import { JsonContentPropertySchema } from './jsonContentProperty';
import { PageRequestSchema } from './pageRequest';
import { CursorSchema } from './cursor';

export const PageResponseJsonContentPropertySchema = apiObject({
  results: z.array(JsonContentPropertySchema).nullish(),
  totalCount: z.number().optional(),
  pageRequest: PageRequestSchema.nullish(),
  nextCursor: CursorSchema.nullish(),
  prevCursor: CursorSchema.nullish(),
});

export type PageResponseJsonContentProperty = z.infer<typeof PageResponseJsonContentPropertySchema>;
