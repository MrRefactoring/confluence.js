import { z } from 'zod';
import { BulkDeletePageEntrySchema } from '../models';

export const BulkDeletePagesSchema = z.object({
  body: z.array(BulkDeletePageEntrySchema).optional(),
});

export type BulkDeletePages = z.input<typeof BulkDeletePagesSchema>;
