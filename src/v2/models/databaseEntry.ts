import { z } from 'zod';
import { apiObject } from '#/core';
import { DatabaseFieldValueSchema } from './databaseFieldValue';

/**
 * A single entry (row) within a database.
 *
 * @experimental
 */
export const DatabaseEntrySchema = apiObject({
  /** Stable identifier of the entry. */
  id: z.string(),
  /** The Confluence content ID of the parent database. */
  databaseId: z.string(),
  /**
   * Map of field ID to field value. Every field on the database is present; unset values are represented as an object
   * with a null `value` rather than omitted.
   */
  values: z.record(z.string(), DatabaseFieldValueSchema),
});

/** @experimental */
export type DatabaseEntry = z.infer<typeof DatabaseEntrySchema>;
