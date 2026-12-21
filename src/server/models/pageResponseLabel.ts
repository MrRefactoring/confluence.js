import { z } from 'zod';
import { apiObject } from '#/core';
import { LabelSchema } from './label';
import { PageRequestSchema } from './pageRequest';
import { CursorSchema } from './cursor';

export const PageResponseLabelSchema = apiObject({
  results: z.array(LabelSchema).nullish(),
  totalCount: z.number().optional(),
  pageRequest: PageRequestSchema.nullish(),
  nextCursor: CursorSchema.nullish(),
  prevCursor: CursorSchema.nullish(),
});

export type PageResponseLabel = z.infer<typeof PageResponseLabelSchema>;
