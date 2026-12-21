import { z } from 'zod';

export const DownloadBackupFileSchema = z.object({
  /** Id of the backup/restore job */
  jobId: z.number(),
});

export type DownloadBackupFile = z.input<typeof DownloadBackupFileSchema>;
