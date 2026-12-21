import { z } from 'zod';
import { UserDetailsForUpdateSchema } from '../models';

export const UpdateCurrentUserSchema = z.object(UserDetailsForUpdateSchema.shape);

export type UpdateCurrentUser = z.input<typeof UpdateCurrentUserSchema>;
