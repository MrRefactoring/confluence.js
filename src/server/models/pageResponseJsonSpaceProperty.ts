import { z } from 'zod';
import { apiObject } from '#/core';
import { JsonSpacePropertySchema } from './jsonSpaceProperty';
import { PageRequestSchema } from './pageRequest';
import { CursorSchema } from './cursor';

export const PageResponseJsonSpacePropertySchema = apiObject({
  results: z.array(JsonSpacePropertySchema).nullish(),
  totalCount: z.number().optional(),
  pageRequest: PageRequestSchema.nullish(),
  nextCursor: CursorSchema.nullish(),
  prevCursor: CursorSchema.nullish(),
});

export type PageResponseJsonSpaceProperty = z.infer<typeof PageResponseJsonSpacePropertySchema>;
