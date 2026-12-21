import { z } from 'zod';
import { apiObject } from '#/core';

export const ResourceTypeSchema = apiObject({
  name: z.string().optional(),
  type: z.string().optional(),
  url: z.string().optional(),
});

export type ResourceType = z.infer<typeof ResourceTypeSchema>;
