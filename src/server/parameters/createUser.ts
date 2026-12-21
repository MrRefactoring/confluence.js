import { z } from 'zod';
import { UserDetailsForCreationSchema } from '../models';

export const CreateUserSchema = z.object(UserDetailsForCreationSchema.shape);

export type CreateUser = z.input<typeof CreateUserSchema>;
