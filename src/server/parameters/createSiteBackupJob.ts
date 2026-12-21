import { z } from 'zod';
import { SiteBackupSettingsSchema } from '../models';

export const CreateSiteBackupJobSchema = z.object(SiteBackupSettingsSchema.shape);

export type CreateSiteBackupJob = z.input<typeof CreateSiteBackupJobSchema>;
