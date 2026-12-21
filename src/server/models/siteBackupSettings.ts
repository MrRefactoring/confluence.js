import { z } from 'zod';
import { apiObject } from '#/core';

export const SiteBackupSettingsSchema = apiObject({
  skipAttachments: z.boolean().optional(),
  keepPermanently: z.boolean().optional(),
  fileNamePrefix: z.string().optional(),
});

export type SiteBackupSettings = z.infer<typeof SiteBackupSettingsSchema>;
