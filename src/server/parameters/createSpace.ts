import { z } from 'zod';
import { SpaceSchema } from '../models';

export const CreateSpaceSchema = z.object(SpaceSchema.shape);

export type CreateSpace = z.input<typeof CreateSpaceSchema>;
