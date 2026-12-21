import { z } from 'zod';
import { apiObject } from '#/core';
import { PageRequestSchema } from './pageRequest';
import { ContentSchema, type Content, type ContentInput } from './content';
import { CursorSchema } from './cursor';
import { PageResponseContentSchema } from './pageResponseContent';

export const RestListContentSchema = apiObject({
  pageRequest: PageRequestSchema.nullish(),
  results: z.array(ContentSchema as z.ZodType<Content, ContentInput>).nullish(),
  nextCursor: CursorSchema.nullish(),
  prevCursor: CursorSchema.nullish(),
  pageResponse: PageResponseContentSchema.nullish(),
  totalCount: z.number().optional(),
  first: (ContentSchema as z.ZodType<Content, ContentInput>).nullish(),
  last: (ContentSchema as z.ZodType<Content, ContentInput>).nullish(),
});

export type RestListContent = z.infer<typeof RestListContentSchema>;
