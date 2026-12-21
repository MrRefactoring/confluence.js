import { z } from 'zod';
import { BulkDeletePageEntrySchema } from '../models';

export const PreviewBulkDeleteSchema = z.object({
  body: z.array(BulkDeletePageEntrySchema).optional(),
});

export type PreviewBulkDelete = z.input<typeof PreviewBulkDeleteSchema>;
