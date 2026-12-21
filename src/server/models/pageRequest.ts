import { z } from 'zod';
import { apiObject } from '#/core';
import { CursorSchema } from './cursor';

export const PageRequestSchema = apiObject({
  limit: z.number().optional(),
  cursor: CursorSchema.nullish(),
  start: z.number().optional(),
});

export type PageRequest = z.infer<typeof PageRequestSchema>;
