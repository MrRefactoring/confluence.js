import { z } from 'zod';
import { apiObject } from '#/core';

export const LinkSchema = apiObject({
  type: z.string().optional(),
  path: z.string().optional(),
});

export type Link = z.infer<typeof LinkSchema>;
