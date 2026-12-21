import { z } from 'zod';
import { apiObject } from '#/core';
import { WebResourceDependenciesSchema } from './webResourceDependencies';
import { ReferenceContentSchema } from './referenceContent';

export const ContentBodySchema = apiObject({
  _links: z.record(z.string(), z.string()).nullish(),
  _expandable: z.record(z.string(), z.string()).nullish(),
  representation: z.string().optional(),
  value: z.string().optional(),
  webresource: WebResourceDependenciesSchema.nullish(),
  content: ReferenceContentSchema.nullish(),
  contentRef: ReferenceContentSchema.nullish(),
});

export type ContentBody = z.infer<typeof ContentBodySchema>;
