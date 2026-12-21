import { z } from 'zod';
import { apiObject } from '#/core';
import { PersonSchema } from './person';
import { PageRequestSchema } from './pageRequest';
import { CursorSchema } from './cursor';

export const PageResponsePersonSchema = apiObject({
  results: z.array(PersonSchema).nullish(),
  totalCount: z.number().optional(),
  pageRequest: PageRequestSchema.nullish(),
  nextCursor: CursorSchema.nullish(),
  prevCursor: CursorSchema.nullish(),
});

export type PageResponsePerson = z.infer<typeof PageResponsePersonSchema>;
