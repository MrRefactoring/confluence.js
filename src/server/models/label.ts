import { z } from 'zod';
import { apiObject } from '#/core';

export const LabelSchema = apiObject({
  prefix: z.string().optional(),
  name: z.string().optional(),
  id: z.string().optional(),
  label: z.string().optional(),
  _links: apiObject({
    base: z.string().optional(),
    context: z.string().optional(),
    self: z.string().optional(),
  }).nullish(),
  _expandable: apiObject({
    attribute: z.string().optional(),
  }).nullish(),
});

export type Label = z.infer<typeof LabelSchema>;
