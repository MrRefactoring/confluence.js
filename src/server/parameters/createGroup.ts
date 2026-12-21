import { z } from 'zod';
import { GroupSchema } from '../models';

export const CreateGroupSchema = z.object(GroupSchema.shape);

export type CreateGroup = z.input<typeof CreateGroupSchema>;
