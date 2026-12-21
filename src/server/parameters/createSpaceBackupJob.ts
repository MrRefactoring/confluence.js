import { z } from 'zod';
import { SpaceBackupSettingsSchema } from '../models';

export const CreateSpaceBackupJobSchema = z.object(SpaceBackupSettingsSchema.shape);

export type CreateSpaceBackupJob = z.input<typeof CreateSpaceBackupJobSchema>;
