import { z } from 'zod';
import { CredentialsSchema } from '../models';

export const ChangePasswordSchema = z.object(CredentialsSchema.shape).extend({
  /** The username identifying the given user */
  username: z.string(),
});

export type ChangePassword = z.input<typeof ChangePasswordSchema>;
