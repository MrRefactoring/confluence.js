import { z } from 'zod';
import { apiObject } from '#/core';
import { PageRequestSchema } from './pageRequest';
import { LabelSchema } from './label';
import { CursorSchema } from './cursor';
import { PageResponseLabelSchema } from './pageResponseLabel';

export const RestListLabelSchema = apiObject({
  pageRequest: PageRequestSchema.nullish(),
  results: z.array(LabelSchema).nullish(),
  nextCursor: CursorSchema.nullish(),
  prevCursor: CursorSchema.nullish(),
  pageResponse: PageResponseLabelSchema.nullish(),
  totalCount: z.number().optional(),
  first: LabelSchema.nullish(),
  last: LabelSchema.nullish(),
});

export type RestListLabel = z.infer<typeof RestListLabelSchema>;
