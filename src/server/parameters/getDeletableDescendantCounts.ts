import { z } from 'zod';
import { DeletableDescendantCountsRequestSchema } from '../models';

export const GetDeletableDescendantCountsSchema = z.object(DeletableDescendantCountsRequestSchema.shape);

export type GetDeletableDescendantCounts = z.input<typeof GetDeletableDescendantCountsSchema>;
