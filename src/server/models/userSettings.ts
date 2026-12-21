import { z } from 'zod';
import { apiObject } from '#/core';

export const UserSettingsSchema = apiObject({
  username: z.string().optional(),
  locale: z.string().optional(),
});

export type UserSettings = z.infer<typeof UserSettingsSchema>;
