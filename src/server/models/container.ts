import { z } from 'zod';
import { apiObject } from '#/core';
import { PersonSchema } from './person';

export const ContainerSchema = apiObject({
  _links: z.record(z.string(), z.string()).nullish(),
  _expandable: z.record(z.string(), z.string()).nullish(),
  key: z.string().optional(),
  name: z.string().optional(),
  status: z.string().optional(),
  type: z.string().optional(),
  creationDate: z.string().optional(),
  lastModificationDate: z.string().optional(),
  id: z.number().optional(),
  creator: PersonSchema.nullish(),
  lastModifier: PersonSchema.nullish(),
});

export type Container = z.infer<typeof ContainerSchema>;
