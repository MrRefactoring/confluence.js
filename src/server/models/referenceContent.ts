import { z } from 'zod';
import { apiObject } from '#/core';

export const ReferenceContentSchema = apiObject({
  _links: z.record(z.string(), z.string()).nullish(),
  _expandable: z.record(z.string(), z.string()).nullish(),
  id: z.string().optional(),
  type: z.string().optional(),
  status: z.string().optional(),
  title: z.string().optional(),
  position: z.number().optional(),
  extensions: z.record(z.string(), z.any()).nullish(),
  idProperties: z.record(z.string(), z.any()).nullish(),
  expanded: z.boolean().optional(),
});

export type ReferenceContent = z.infer<typeof ReferenceContentSchema>;
