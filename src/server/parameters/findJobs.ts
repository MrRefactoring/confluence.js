import { z } from 'zod';
import { openEnum } from '#/core';

export const FindJobsSchema = z.object({
  /** UserName of user who had created a job. */
  owner: z.string().optional(),
  /** The key of the Space the User is attempting to view. */
  spaceKey: z.string().optional(),
  /** Minimum job creation date. Supported date format is `yyyy-MM-ddTHH:mm:ss.SSSZ` */
  fromDate: z.string().optional(),
  /** List of job states. Acceptable values: "QUEUED", "PROCESSING", "FINISHED", "CANCELLING", "CANCELLED", "FAILED" */
  jobStates: z
    .array(openEnum(['QUEUED', 'PROCESSING', 'COMPLETING', 'FINISHED', 'CANCELLING', 'CANCELLED', 'FAILED']))
    .optional(),
  /** Maximum job create date. Supported date format is `yyyy-MM-ddTHH:mm:ss.SSSZ` */
  toDate: z.string().optional(),
  /** Job operation. Acceptable values: "BACKUP" and "RESTORE" */
  jobOperation: z.string().optional(),
  /** Amount of jobs that should be returned */
  limit: z.number().optional(),
  /** Scope of the job. Acceptable values: "SPACE" and "SITE" */
  jobScope: z.string().optional(),
});

export type FindJobs = z.input<typeof FindJobsSchema>;
