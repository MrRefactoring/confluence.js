import { z } from 'zod';
import { apiObject } from '#/core';

export const SpaceRestoreSettingsSchema = apiObject({
  filename: z.string().optional(),
  skipReindex: z.boolean().optional(),
  fileName: z.string().optional(),
});

export type SpaceRestoreSettings = z.infer<typeof SpaceRestoreSettingsSchema>;
