import { z } from 'zod';
import { SpaceSchema } from '../models';

export const CreatePrivateSpaceSchema = z.object(SpaceSchema.shape);

export type CreatePrivateSpace = z.input<typeof CreatePrivateSpaceSchema>;
