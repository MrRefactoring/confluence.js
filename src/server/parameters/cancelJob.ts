import { z } from 'zod';

export const CancelJobSchema = z.object({
  /** Id of the backup/restore job */
  jobId: z.number(),
});

export type CancelJob = z.input<typeof CancelJobSchema>;
