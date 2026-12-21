import { z } from 'zod';
import { apiObject } from '#/core';
import { ContentSchema, type Content, type ContentInput } from './content';
import { ContainerSummarySchema } from './containerSummary';
import { ReferenceContainerSummarySchema } from './referenceContainerSummary';
import { ReferenceObjectSchema } from './referenceObject';
import { ResourceTypeSchema } from './resourceType';

export const SearchResultSchema = apiObject({
  timestamp: z.number().optional(),
  content: (ContentSchema as z.ZodType<Content, ContentInput>).nullish(),
  title: z.string().optional(),
  excerpt: z.string().optional(),
  url: z.string().optional(),
  resultParentContainer: ContainerSummarySchema.nullish(),
  resultGlobalContainer: ContainerSummarySchema.nullish(),
  iconCssClass: z.string().optional(),
  lastModified: z.coerce.date().optional(),
  friendlyLastModified: z.string().optional(),
  entity: z.record(z.string(), z.any()).nullish(),
  resultGlobalContainerRef: ReferenceContainerSummarySchema.nullish(),
  entityRef: ReferenceObjectSchema.nullish(),
  resultParentRef: ReferenceContainerSummarySchema.nullish(),
  resourceType: ResourceTypeSchema.nullish(),
  entityType: z.string().optional(),
  _links: apiObject({
    base: z.string().optional(),
    context: z.string().optional(),
    self: z.string().optional(),
  }).nullish(),
  _expandable: apiObject({
    attribute: z.string().optional(),
  }).nullish(),
});

export type SearchResult = z.infer<typeof SearchResultSchema>;
