import { z } from 'zod';
import { apiObject } from '#/core';

export const JobStatisticsSchema = apiObject({
  totalObjectsCount: z.number().optional(),
  processedObjectsCount: z.number().optional(),
  persistedObjectsCount: z.number().optional(),
  skippedObjectsCount: z.number().optional(),
  reusedObjectsCount: z.number().optional(),
});

export type JobStatistics = z.infer<typeof JobStatisticsSchema>;
