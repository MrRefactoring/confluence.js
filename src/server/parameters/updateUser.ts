import { z } from 'zod';
import { UserDetailsForUpdateSchema } from '../models';

export const UpdateUserSchema = z.object(UserDetailsForUpdateSchema.shape).extend({
  username: z.string(),
});

export type UpdateUser = z.input<typeof UpdateUserSchema>;
