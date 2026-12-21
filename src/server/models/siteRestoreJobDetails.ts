import { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { SiteRestoreSettingsSchema } from './siteRestoreSettings';
import { JobStatisticsSchema } from './jobStatistics';

export const SiteRestoreJobDetailsSchema = apiObject({
  id: z.number().optional(),
  jobOperation: openEnum(['BACKUP', 'RESTORE']).optional(),
  jobScope: openEnum(['SPACE', 'SITE']).optional(),
  jobState: openEnum([
    'QUEUED',
    'PROCESSING',
    'COMPLETING',
    'FINISHED',
    'CANCELLING',
    'CANCELLED',
    'FAILED',
  ]).optional(),
  createTime: z.coerce.date().optional(),
  startProcessingTime: z.coerce.date().optional(),
  finishProcessingTime: z.coerce.date().optional(),
  cancelTime: z.coerce.date().optional(),
  errorMessage: z.string().optional(),
  owner: z.string().optional(),
  cancelledBy: z.string().optional(),
  fileName: z.string().optional(),
  spaceKeys: z.string().optional(),
  fileDeleteTime: z.coerce.date().optional(),
  fileExists: z.boolean().optional(),
  jobSettings: SiteRestoreSettingsSchema.nullish(),
  statistics: JobStatisticsSchema.nullish(),
  jobStatistics: JobStatisticsSchema.nullish(),
});

export type SiteRestoreJobDetails = z.infer<typeof SiteRestoreJobDetailsSchema>;
