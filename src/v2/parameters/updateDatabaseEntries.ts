import { z } from 'zod';
import { DatabaseUpdateEntriesSchema } from '../models';

/** @experimental */
export const UpdateDatabaseEntriesSchema = z.object(DatabaseUpdateEntriesSchema.shape).extend({
  /** The Confluence content ID of the database, represented as an ASCII decimal-digit string. */
  id: z.string(),
});

/** @experimental */
export type UpdateDatabaseEntries = z.input<typeof UpdateDatabaseEntriesSchema>;
