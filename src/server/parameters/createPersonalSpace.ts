import { z } from 'zod';
import { PersonalSpaceDetailsForCreationSchema } from '../models';

export const CreatePersonalSpaceSchema = z.object(PersonalSpaceDetailsForCreationSchema.shape).extend({
  /** The username of the user to create personal space for. */
  username: z.string(),
});

export type CreatePersonalSpace = z.input<typeof CreatePersonalSpaceSchema>;
