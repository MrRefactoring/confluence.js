import { z } from 'zod';
import { apiObject } from '#/core';
import { ContentSchema, type Content, type ContentInput } from './content';
import { PageRequestSchema } from './pageRequest';
import { CursorSchema } from './cursor';

export const PageResponseContentSchema = apiObject({
  results: z.array(ContentSchema as z.ZodType<Content, ContentInput>).nullish(),
  totalCount: z.number().optional(),
  pageRequest: PageRequestSchema.nullish(),
  nextCursor: CursorSchema.nullish(),
  prevCursor: CursorSchema.nullish(),
});

export type PageResponseContent = z.infer<typeof PageResponseContentSchema>;
