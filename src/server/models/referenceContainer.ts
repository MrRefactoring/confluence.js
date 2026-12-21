import { z } from 'zod';
import { apiObject } from '#/core';

export const ReferenceContainerSchema = apiObject({
  idProperties: z.record(z.string(), z.any()).nullish(),
  expanded: z.boolean().optional(),
});

export type ReferenceContainer = z.infer<typeof ReferenceContainerSchema>;
