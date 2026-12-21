import { z } from 'zod';
import { apiObject } from '#/core';
import { DatabaseFieldValueSchema } from './databaseFieldValue';
import { DatabasesPublicApiLinksSchema } from './databasesPublicApiLinks';

/**
 * A single entry, not wrapped in a `results` array, with a `_links.self` path and an absolute `_links.base` URL.
 *
 * @experimental
 */
export const DatabaseEntrySingleSchema = apiObject({
  /** Stable identifier of the entry. */
  id: z.string(),
  /** The Confluence content ID of the parent database. */
  databaseId: z.string(),
  /**
   * Map of field ID to field value. Every field on the database is present; unset values are represented as an object
   * with a null `value` rather than omitted.
   */
  values: z.record(z.string(), DatabaseFieldValueSchema),
  _links: DatabasesPublicApiLinksSchema,
});

/** @experimental */
export type DatabaseEntrySingle = z.infer<typeof DatabaseEntrySingleSchema>;
