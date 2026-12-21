import { z } from 'zod';
import { PersonalSpaceDetailsForCreationSchema } from '../models';

export const CreateCurrentUserPersonalSpaceSchema = z.object(PersonalSpaceDetailsForCreationSchema.shape);

export type CreateCurrentUserPersonalSpace = z.input<typeof CreateCurrentUserPersonalSpaceSchema>;
