import { z } from 'zod';
import { apiObject } from '#/core';
import { PageRequestSchema } from './pageRequest';
import { JsonContentPropertySchema } from './jsonContentProperty';
import { CursorSchema } from './cursor';
import { PageResponseJsonContentPropertySchema } from './pageResponseJsonContentProperty';

export const RestListJsonContentPropertySchema = apiObject({
  pageRequest: PageRequestSchema.nullish(),
  results: z.array(JsonContentPropertySchema).nullish(),
  nextCursor: CursorSchema.nullish(),
  prevCursor: CursorSchema.nullish(),
  pageResponse: PageResponseJsonContentPropertySchema.nullish(),
  totalCount: z.number().optional(),
  first: JsonContentPropertySchema.nullish(),
  last: JsonContentPropertySchema.nullish(),
});

export type RestListJsonContentProperty = z.infer<typeof RestListJsonContentPropertySchema>;
