import { z } from 'zod';
import { apiObject } from '#/core';
import { SuperBatchWebResourcesSchema } from './superBatchWebResources';

export const WebResourceDependenciesSchema = apiObject({
  keys: z.array(z.string()).nullish(),
  contexts: z.array(z.string()).nullish(),
  uris: z.record(z.string(), z.any()).nullish(),
  tags: z.record(z.string(), z.any()).nullish(),
  superbatch: SuperBatchWebResourcesSchema.nullish(),
});

export type WebResourceDependencies = z.infer<typeof WebResourceDependenciesSchema>;
