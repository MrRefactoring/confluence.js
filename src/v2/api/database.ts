import { requestPages, type PaginatedResponse } from '#/core/paginatedResponse';
import { DatabaseSchema, type Database } from '../models/database';
import { DatabaseFieldListSchema, type DatabaseFieldList } from '../models/databaseFieldList';
import { DatabaseViewListSchema, type DatabaseViewList } from '../models/databaseViewList';
import { DatabaseEntrySingleSchema, type DatabaseEntrySingle } from '../models/databaseEntrySingle';
import { DatabaseEntryListSchema, type DatabaseEntryList } from '../models/databaseEntryList';
import { DatabaseEntryWriteSchema, type DatabaseEntryWrite } from '../models/databaseEntryWrite';
import type { CreateDatabase } from '../parameters/createDatabase';
import type { GetDatabaseById } from '../parameters/getDatabaseById';
import type { DeleteDatabase } from '../parameters/deleteDatabase';
import type { GetDatabaseFields } from '../parameters/getDatabaseFields';
import type { GetDatabaseViews } from '../parameters/getDatabaseViews';
import type { GetDatabaseEntryById } from '../parameters/getDatabaseEntryById';
import type { GetDatabaseEntries } from '../parameters/getDatabaseEntries';
import type { CreateDatabaseEntries } from '../parameters/createDatabaseEntries';
import type { UpdateDatabaseEntries } from '../parameters/updateDatabaseEntries';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Creates a database in the space.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the corresponding space.
 * Permission to create a database in the space.
 */
export async function createDatabase(
  client: Client,
  parameters: CreateDatabase,
  options?: RequestOptions,
): Promise<Database> {
  const config: SendRequestOptions<Database> = {
    url: '/wiki/api/v2/databases',
    method: 'POST',
    searchParams: {
      private: parameters.private,
    },
    body: parameters.body,
    schema: DatabaseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns a specific database.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the database and its
 * corresponding space.
 */
export async function getDatabaseById(
  client: Client,
  parameters: GetDatabaseById,
  options?: RequestOptions,
): Promise<Database> {
  const config: SendRequestOptions<Database> = {
    url: `/wiki/api/v2/databases/${parameters.id}`,
    method: 'GET',
    searchParams: {
      'include-collaborators': parameters.includeCollaborators,
      'include-direct-children': parameters.includeDirectChildren,
      'include-operations': parameters.includeOperations,
      'include-properties': parameters.includeProperties,
    },
    schema: DatabaseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Delete a database by id.
 *
 * Deleting a database moves the database to the trash, where it can be restored later
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the database and its
 * corresponding space. Permission to delete databases in the space.
 */
export async function deleteDatabase(
  client: Client,
  parameters: DeleteDatabase,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/wiki/api/v2/databases/${parameters.id}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns the field definitions (schema) for a database, ordered by the user-defined column order, using cursor-based
 * pagination.
 *
 * > **Consistency:** Responses may not immediately reflect recent changes. Clients requiring read-after-write
 * > confirmation should poll with bounded backoff.
 *
 * > **Experimental:** This operation is experimental and may change in backwards-incompatible ways without notice.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the database and its
 * corresponding space.
 *
 * @experimental
 */
export function getDatabaseFields(
  client: Client,
  parameters: GetDatabaseFields,
  options?: RequestOptions,
): PaginatedResponse<DatabaseFieldList> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetDatabaseFields;

      const config: SendRequestOptions<DatabaseFieldList> = {
        url: `/wiki/api/v2/databases/${parameters.id}/fields`,
        method: 'GET',
        useLinkHeader: true,
        headers: {
          'If-None-Match': parameters['If-None-Match'],
        },
        searchParams: {
          limit: parameters.limit,
          cursor: parameters.cursor,
        },
        schema: DatabaseFieldListSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Returns the views defined on a database using cursor-based pagination. Only view IDs, names, and types are returned;
 * view configuration is not exposed.
 *
 * > **Consistency:** Responses may not immediately reflect recent changes. Clients requiring read-after-write
 * > confirmation should poll with bounded backoff.
 *
 * > **Experimental:** This operation is experimental and may change in backwards-incompatible ways without notice.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the database and its
 * corresponding space.
 *
 * @experimental
 */
export function getDatabaseViews(
  client: Client,
  parameters: GetDatabaseViews,
  options?: RequestOptions,
): PaginatedResponse<DatabaseViewList> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetDatabaseViews;

      const config: SendRequestOptions<DatabaseViewList> = {
        url: `/wiki/api/v2/databases/${parameters.id}/views`,
        method: 'GET',
        useLinkHeader: true,
        headers: {
          'If-None-Match': parameters['If-None-Match'],
        },
        searchParams: {
          limit: parameters.limit,
          cursor: parameters.cursor,
        },
        schema: DatabaseViewListSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Returns a single entry (row) from a database by ID.
 *
 * > **Consistency:** Responses may not immediately reflect recent changes. Clients requiring read-after-write
 * > confirmation should poll with bounded backoff.
 *
 * > **Experimental:** This operation is experimental and may change in backwards-incompatible ways without notice.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the database and its
 * corresponding space.
 *
 * @experimental
 */
export async function getDatabaseEntryById(
  client: Client,
  parameters: GetDatabaseEntryById,
  options?: RequestOptions,
): Promise<DatabaseEntrySingle> {
  const config: SendRequestOptions<DatabaseEntrySingle> = {
    url: `/wiki/api/v2/databases/${parameters.id}/entries/${parameters.entryId}`,
    method: 'GET',
    headers: {
      'If-None-Match': parameters['If-None-Match'],
    },
    schema: DatabaseEntrySingleSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns the entries (rows) of a database, with optional filtering, sorting, and cursor-based pagination. Entry values
 * are keyed by field ID; use Get fields for database (`GET /databases/{id}/fields`) to map field IDs to names.
 *
 * Filtering is expressed with bracket-scoped query parameters keyed on field ID. The exact operators vary by field type
 * and are documented on the `filter` parameter. Multiple filters are combined with AND. Unsupported operators and
 * non-filterable fields return distinct structured `400` responses.
 *
 * Pagination uses opaque, offset-based continuation tokens and is best effort while a database is changing. Concurrent
 * inserts, deletes, or changes to a sort value can cause duplicate or omitted rows across pages. Restart from the first
 * page when a consistent export is required.
 *
 * Results are based on the database, not a particular view. A view's filters, sorting, grouping, and field visibility
 * do not affect the response.
 *
 * > **Consistency:** Responses may not immediately reflect recent changes. Clients requiring read-after-write
 * > confirmation should poll with bounded backoff.
 *
 * > **Experimental:** This operation is experimental and may change in backwards-incompatible ways without notice.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the database and its
 * corresponding space.
 *
 * @experimental
 */
export function getDatabaseEntries(
  client: Client,
  parameters: GetDatabaseEntries,
  options?: RequestOptions,
): PaginatedResponse<DatabaseEntryList> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetDatabaseEntries;

      const config: SendRequestOptions<DatabaseEntryList> = {
        url: `/wiki/api/v2/databases/${parameters.id}/entries`,
        method: 'GET',
        useLinkHeader: true,
        headers: {
          'If-None-Match': parameters['If-None-Match'],
        },
        searchParams: {
          limit: parameters.limit,
          cursor: parameters.cursor,
          sort: parameters.sort,
          filter: parameters.filter,
        },
        schema: DatabaseEntryListSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * > **Early access:** Entry writes are available only on enrolled Confluence sites. Other sites return `403
 * > FEATURE_NOT_ENABLED`. OAuth scopes alone don't enable access.
 *
 * Creates entries (rows) in an existing database, appending them in input order. Entry values are keyed by field ID;
 * use Get fields for database (`GET /databases/{id}/fields`) to map field IDs to names and select options. Text,
 * number, checkbox, date, and select fields are writable.
 *
 * Omitted fields use their configured defaults, where applicable. Explicit clears suppress defaults. Each entry must
 * supply at least one field value. The batch is validated and saved as a single operation; validation failures do not
 * persist partial results. Success returns entry IDs and zero-based request indexes.
 *
 * These operations don't deduplicate requests or replay saved responses. Retrying can create duplicate entries. After
 * `WRITE_OUTCOME_UNKNOWN`, a gateway failure, or a lost response, the write may have saved. Reconcile before deciding
 * to retry.
 *
 * > **Consistency:** Responses may not immediately reflect recent changes. Clients requiring read-after-write
 * > confirmation should poll with bounded backoff. An immediate read cannot prove that a write failed.
 *
 * > **Experimental:** This operation is experimental and may change in backwards-incompatible ways without notice.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view and edit the database and
 * view its corresponding space.
 *
 * @experimental
 */
export async function createDatabaseEntries(
  client: Client,
  parameters: CreateDatabaseEntries,
  options?: RequestOptions,
): Promise<DatabaseEntryWrite> {
  const config: SendRequestOptions<DatabaseEntryWrite> = {
    url: `/wiki/api/v2/databases/${parameters.id}/entries`,
    method: 'POST',
    body: {
      entries: parameters.entries,
    },
    schema: DatabaseEntryWriteSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * > **Early access:** Entry writes are available only on enrolled Confluence sites. Other sites return `403
 * > FEATURE_NOT_ENABLED`. OAuth scopes alone don't enable access.
 *
 * Updates entries (rows) in a database. Each entry supplies its ID and values keyed by field ID; use Get fields for
 * database (`GET /databases/{id}/fields`) to map field IDs to names and select options. Text, number, checkbox, date,
 * and select fields are writable.
 *
 * Supplied values replace the corresponding cell values, including the complete selection for select fields. Omitted
 * fields remain unchanged; explicit clears remove values without reapplying defaults. The batch is validated and saved
 * as a single operation; validation failures do not persist partial results. Success returns entry IDs and zero-based
 * request indexes.
 *
 * These operations don't deduplicate requests or replay saved responses. Retrying can overwrite intervening edits.
 * After `WRITE_OUTCOME_UNKNOWN`, a gateway failure, or a lost response, the write may have saved. Reconcile before
 * deciding to retry.
 *
 * > **Consistency:** Responses may not immediately reflect recent changes. Clients requiring read-after-write
 * > confirmation should poll with bounded backoff. An immediate read cannot prove that a write failed.
 *
 * > **Experimental:** This operation is experimental and may change in backwards-incompatible ways without notice.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view and edit the database and
 * view its corresponding space.
 *
 * @experimental
 */
export async function updateDatabaseEntries(
  client: Client,
  parameters: UpdateDatabaseEntries,
  options?: RequestOptions,
): Promise<DatabaseEntryWrite> {
  const config: SendRequestOptions<DatabaseEntryWrite> = {
    url: `/wiki/api/v2/databases/${parameters.id}/entries`,
    method: 'PATCH',
    body: {
      entries: parameters.entries,
    },
    schema: DatabaseEntryWriteSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}
