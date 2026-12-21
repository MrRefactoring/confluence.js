import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

/** @experimental */
export const BulkTransitionTaskStatusSchema = apiObject({
  /** The ID of the task. */
  taskId: z.string(),
  /** The current status of the task. */
  status: openEnum(['IN_PROGRESS', 'COMPLETED', 'FAILED']),
  /** Human-readable error message describing why the task failed. Only present when status is FAILED. */
  errorMessage: z.string().nullish(),
});

/** @experimental */
export type BulkTransitionTaskStatus = z.infer<typeof BulkTransitionTaskStatusSchema>;
