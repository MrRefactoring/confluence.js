import { z } from 'zod';
import { apiObject } from '#/core';

export const GroupSchema = apiObject({
  name: z.string().optional(),
  type: z.string().optional(),
  _links: z.record(z.string(), z.string()).nullish(),
});

export type Group = z.infer<typeof GroupSchema>;
