import { z } from 'zod';
import { apiObject } from '#/core';
import { ReferenceContentSchema } from './referenceContent';

export const ContentRestrictionSchema = apiObject({
  content: ReferenceContentSchema.nullish(),
  operation: z.string().optional(),
  restrictions: z.record(z.string(), z.any()).nullish(),
  lastModificationDate: z.coerce.date().optional(),
});

export type ContentRestriction = z.infer<typeof ContentRestrictionSchema>;
