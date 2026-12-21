import { z } from 'zod';
import { apiObject } from '#/core';

export const IconSchema = apiObject({
  path: z.string().optional(),
  width: z.number().optional(),
  height: z.number().optional(),
  isDefault: z.boolean().optional(),
});

export type Icon = z.infer<typeof IconSchema>;
