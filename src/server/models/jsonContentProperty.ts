import { z } from 'zod';
import { apiObject } from '#/core';
import { JsonStringSchema } from './jsonString';
import { VersionSchema } from './version';
import { ContentSchema, type Content, type ContentInput } from './content';
import { ReferenceContentSchema } from './referenceContent';

export const JsonContentPropertySchema = apiObject({
  key: z.string().optional(),
  value: JsonStringSchema.nullish(),
  version: VersionSchema.nullish(),
  id: z.string().optional(),
  content: (ContentSchema as z.ZodType<Content, ContentInput>).nullish(),
  contentRef: ReferenceContentSchema.nullish(),
  _links: apiObject({
    base: z.string().optional(),
    context: z.string().optional(),
    self: z.string().optional(),
  }).nullish(),
  _expandable: apiObject({
    attribute: z.string().optional(),
  }).nullish(),
});

export type JsonContentProperty = z.infer<typeof JsonContentPropertySchema>;
