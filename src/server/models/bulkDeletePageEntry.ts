import { z } from 'zod';
import { apiObject } from '#/core';

export const BulkDeletePageEntrySchema = apiObject({
  contentId: z.string().optional(),
  deleteAllDescendants: z.boolean().optional(),
  excludedDescendantIds: z.array(z.string()).nullish(),
});

export type BulkDeletePageEntry = z.infer<typeof BulkDeletePageEntrySchema>;
