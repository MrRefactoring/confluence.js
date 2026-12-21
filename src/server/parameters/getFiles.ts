import { z } from 'zod';

export const GetFilesSchema = z.object({
  /** Name of type of restore job (SITE or SPACE or null), if null, all backup files are listed */
  jobScope: z.string().optional(),
});

export type GetFiles = z.input<typeof GetFilesSchema>;
