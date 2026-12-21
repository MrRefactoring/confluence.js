import { z } from 'zod';
import { apiObject } from '#/core';

export const SuperBatchWebResourcesSchema = apiObject({
  uris: z.record(z.string(), z.any()).nullish(),
  tags: z.record(z.string(), z.any()).nullish(),
  metatags: z.string().optional(),
});

export type SuperBatchWebResources = z.infer<typeof SuperBatchWebResourcesSchema>;
