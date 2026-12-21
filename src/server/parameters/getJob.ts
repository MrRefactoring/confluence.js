import { z } from 'zod';

export const GetJobSchema = z.object({
  /** Id of the backup/restore job */
  jobId: z.number(),
});

export type GetJob = z.input<typeof GetJobSchema>;
