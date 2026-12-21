import { z } from 'zod';
import { apiObject } from '#/core';

export const JsonStringSchema = apiObject({
  value: z.string().optional(),
});

export type JsonString = z.infer<typeof JsonStringSchema>;
