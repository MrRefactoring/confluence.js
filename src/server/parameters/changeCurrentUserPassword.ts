import { z } from 'zod';
import { PasswordChangeDetailsSchema } from '../models';

export const ChangeCurrentUserPasswordSchema = z.object(PasswordChangeDetailsSchema.shape);

export type ChangeCurrentUserPassword = z.input<typeof ChangeCurrentUserPasswordSchema>;
