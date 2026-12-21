import { z } from 'zod';
import { apiObject } from '#/core';

export const SiteRestoreSettingsSchema = apiObject({
  filename: z.string().optional(),
  skipReindex: z.boolean().optional(),
  fileName: z.string().optional(),
});

export type SiteRestoreSettings = z.infer<typeof SiteRestoreSettingsSchema>;
