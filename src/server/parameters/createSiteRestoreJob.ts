import { z } from 'zod';
import { SiteRestoreSettingsSchema } from '../models';

export const CreateSiteRestoreJobSchema = z.object(SiteRestoreSettingsSchema.shape);

export type CreateSiteRestoreJob = z.input<typeof CreateSiteRestoreJobSchema>;
