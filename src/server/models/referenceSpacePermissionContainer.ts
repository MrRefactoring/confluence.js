import { z } from 'zod';
import { apiObject } from '#/core';

export const ReferenceSpacePermissionContainerSchema = apiObject({
  idProperties: z.record(z.string(), z.any()).nullish(),
  expanded: z.boolean().optional(),
});

export type ReferenceSpacePermissionContainer = z.infer<typeof ReferenceSpacePermissionContainerSchema>;
