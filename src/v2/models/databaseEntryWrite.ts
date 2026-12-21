import { z } from 'zod';
import { apiObject } from '#/core';
import { DatabasesPublicApiLinksSchema } from './databasesPublicApiLinks';

/**
 * Compact results in request order. Each result's index is its zero-based request position, not a permanent row rank.
 * Entry IDs are unique. No full entry values or pagination metadata are returned.
 *
 * @experimental
 */
export const DatabaseEntryWriteSchema = apiObject({
  results: z.array(
    apiObject({
      /** Zero-based position of the entry in the request. */
      index: z.number(),
      /** UUID of the created or updated entry. */
      id: z.string(),
    }),
  ),
  _links: DatabasesPublicApiLinksSchema,
});

/** @experimental */
export type DatabaseEntryWrite = z.infer<typeof DatabaseEntryWriteSchema>;
