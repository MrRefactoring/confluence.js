import { z } from 'zod';

/** @experimental */
export const GetDatabaseFieldsSchema = z.object({
  /** The Confluence content ID of the database, represented as an ASCII decimal-digit string. */
  id: z.string(),
  /**
   * Maximum number of results to return. The value must be a positive integer without a sign, decimal point, or leading
   * zero. The default is 50 and the maximum is 250.
   */
  limit: z.number().optional(),
  /**
   * Opaque, offset-based continuation token obtained from `_links.next` or the `Link` response header. A cursor is
   * scoped to the database, collection endpoint, filters, sort, and page size that produced it. Reusing a well-formed
   * cursor with any different query context returns `CURSOR_QUERY_MISMATCH`; malformed or structurally invalid cursors
   * return `INVALID_CURSOR`, and a decoded but unsupported version returns `UNSUPPORTED_CURSOR_VERSION`.
   *
   * Cursor versions remain decodable for at least 24 hours, but the API does not promise TTL-expiration detection.
   * Cursors are continuation state, not caller-scoped credentials, and authorization is re-evaluated on every request.
   * Their query-context fingerprint is unsigned and must not be treated as authentication or tamper protection.
   *
   * Pagination is best effort under concurrent mutation. Inserts, deletes, or changes to sort values can cause
   * duplicate or omitted rows; restart from the first page when a consistent export is required.
   */
  cursor: z.string().optional(),
  /**
   * One or more entity tags previously returned for this exact request URL. A matching strong or weak validator returns
   * `304` with no response body.
   */
  'If-None-Match': z.string().optional(),
});

/** @experimental */
export type GetDatabaseFields = z.input<typeof GetDatabaseFieldsSchema>;
