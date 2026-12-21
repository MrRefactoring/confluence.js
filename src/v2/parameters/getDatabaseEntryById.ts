import { z } from 'zod';

/** @experimental */
export const GetDatabaseEntryByIdSchema = z.object({
  /** The Confluence content ID of the database, represented as an ASCII decimal-digit string. */
  id: z.string(),
  /** The ID of the entry to be returned. */
  entryId: z.string(),
  /**
   * One or more entity tags previously returned for this exact request URL. A matching strong or weak validator returns
   * `304` with no response body.
   */
  'If-None-Match': z.string().optional(),
});

/** @experimental */
export type GetDatabaseEntryById = z.input<typeof GetDatabaseEntryByIdSchema>;
