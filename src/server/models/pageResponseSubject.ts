import { z } from 'zod';
import { apiObject } from '#/core';
import { SubjectSchema } from './subject';
import { PageRequestSchema } from './pageRequest';
import { CursorSchema } from './cursor';

export const PageResponseSubjectSchema = apiObject({
  results: z.array(SubjectSchema).nullish(),
  totalCount: z.number().optional(),
  pageRequest: PageRequestSchema.nullish(),
  nextCursor: CursorSchema.nullish(),
  prevCursor: CursorSchema.nullish(),
});

export type PageResponseSubject = z.infer<typeof PageResponseSubjectSchema>;
