import { z } from 'zod';
import { apiObject } from '#/core';

export const ReIndexTaskEntitySchema = apiObject({
  message: z.string().optional(),
  /** Whether the reindex operation has finished */
  finished: z.boolean().optional(),
  /** Percentage of the reindex operation that has been completed */
  percentageComplete: z.number().optional(),
  /** Elapsed time for the reindex operation */
  elapsedTime: z.string().optional(),
  /** Unique identifier for the reindex job */
  jobID: z.number().optional(),
});

export type ReIndexTaskEntity = z.infer<typeof ReIndexTaskEntitySchema>;
