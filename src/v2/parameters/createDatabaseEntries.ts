import { z } from 'zod';
import { DatabaseCreateEntriesSchema } from '../models';

/** @experimental */
export const CreateDatabaseEntriesSchema = z.object(DatabaseCreateEntriesSchema.shape).extend({
  /** The Confluence content ID of the database, represented as an ASCII decimal-digit string. */
  id: z.string(),
});

/** @experimental */
export type CreateDatabaseEntries = z.input<typeof CreateDatabaseEntriesSchema>;
