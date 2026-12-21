import { z } from 'zod';
import { SpaceRestoreSettingsSchema } from '../models';

export const CreateSpaceRestoreJobSchema = z.object(SpaceRestoreSettingsSchema.shape);

export type CreateSpaceRestoreJob = z.input<typeof CreateSpaceRestoreJobSchema>;
