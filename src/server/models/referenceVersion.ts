import { z } from 'zod';
import { apiObject } from '#/core';
import { PersonSchema } from './person';
import { ReferenceContentSchema } from './referenceContent';

export const ReferenceVersionSchema = apiObject({
  _links: z.record(z.string(), z.string()).nullish(),
  _expandable: z.record(z.string(), z.string()).nullish(),
  by: PersonSchema.nullish(),
  when: z.coerce.date().optional(),
  message: z.string().optional(),
  number: z.number().optional(),
  minorEdit: z.boolean().optional(),
  hidden: z.boolean().optional(),
  syncRev: z.string().optional(),
  content: ReferenceContentSchema.nullish(),
  contentRef: ReferenceContentSchema.nullish(),
  idProperties: z.record(z.string(), z.any()).nullish(),
  expanded: z.boolean().optional(),
});

export type ReferenceVersion = z.infer<typeof ReferenceVersionSchema>;
