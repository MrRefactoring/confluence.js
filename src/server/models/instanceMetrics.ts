import { z } from 'zod';
import { apiObject } from '#/core';

export const InstanceMetricsSchema = apiObject({
  pages: z.number().optional(),
  spaces: z.number().optional(),
  users: z.number().optional(),
});

export type InstanceMetrics = z.infer<typeof InstanceMetricsSchema>;
