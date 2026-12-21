import { z } from 'zod';
import { apiObject } from '#/core';

export const SpaceBackupSettingsSchema = apiObject({
  spaceKeys: z.array(z.string()).nullish(),
  keepPermanently: z.boolean().optional(),
  fileNamePrefix: z.string().optional(),
});

export type SpaceBackupSettings = z.infer<typeof SpaceBackupSettingsSchema>;
