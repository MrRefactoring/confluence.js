import { z } from 'zod';
import { UserSettingsSchema } from '../models';

export const UpdateUserSettingsSchema = z.object(UserSettingsSchema.shape);

export type UpdateUserSettings = z.input<typeof UpdateUserSettingsSchema>;
