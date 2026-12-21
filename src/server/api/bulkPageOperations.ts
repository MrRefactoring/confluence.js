import type { BulkDeletePages } from '../parameters/bulkDeletePages';
import type { GetChildren } from '../parameters/getChildren';
import type { GetDeletableDescendantCounts } from '../parameters/getDeletableDescendantCounts';
import type { GetRootPages } from '../parameters/getRootPages';
import type { PreviewBulkDelete } from '../parameters/previewBulkDelete';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Triggers a bulk delete operation on the specified pages. Each entry specifies a page to delete and whether all
 * descendant pages should also be deleted. When deleteAllDescendants is true, the entire page subtree is trashed
 * (except excludedIds if present). When false, only the specified page is trashed and its children are re-parented.
 * Returns a long-running task that can be monitored for progress.
 *
 * Example request body:
 *
 * ```json
 * [
 *   { "contentId": 12345, "deleteAllDescendants": true },
 *   { "contentId": 99999, "deleteAllDescendants": true, "excludedDescendantIds": [72837] },
 *   { "contentId": 67890, "deleteAllDescendants": false }
 * ]
 * ```
 */
export async function bulkDeletePages(
  client: Client,
  parameters: BulkDeletePages,
  options?: RequestOptions,
): Promise<unknown> {
  const config: SendRequestOptions<unknown> = {
    url: '/rest/api/content/bulk/page/delete',
    method: 'POST',
    body: parameters.body,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Fetches direct child pages of a parent page. Uses bulk permission checking for optimal performance. Uses cursor
 * (keyset) pagination: pages are ordered by id and the response includes a 'nextCursor' token (null when there are no
 * further results). Omit 'cursor' (or pass an empty value) to fetch the first batch.
 */
export async function getChildren(client: Client, parameters: GetChildren, options?: RequestOptions): Promise<unknown> {
  const config: SendRequestOptions<unknown> = {
    url: `/rest/api/content/bulk/page/${encodeURIComponent(parameters.pageId)}/children`,
    method: 'GET',
    searchParams: {
      cursor: parameters.cursor,
      limit: parameters.limit,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns the number of descendant pages that the current user can delete for each of the specified pages.
 *
 * For confluence-administrators, this returns the raw database count (all descendants are deletable since admins bypass
 * permission checks). For regular users, CQL search is used to count permission-filtered descendants via the search
 * index.
 *
 * Example request body:
 *
 * ```json
 * { "pageIds": [12345, 67890] }
 * ```
 *
 * Example response:
 *
 * ```json
 * { "counts": { "12345": 42, "67890": 7 } }
 * ```
 */
export async function getDeletableDescendantCounts(
  client: Client,
  parameters: GetDeletableDescendantCounts,
  options?: RequestOptions,
): Promise<unknown> {
  const config: SendRequestOptions<unknown> = {
    url: '/rest/api/content/bulk/page/delete/deletableDescendantCounts',
    method: 'POST',
    body: {
      pageIds: parameters.pageIds,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns the limits and constraints for bulk delete operations, including the maximum number of entries allowed per
 * request.
 */
export async function getDeleteLimits(client: Client, options?: RequestOptions): Promise<unknown> {
  const config: SendRequestOptions<unknown> = {
    url: '/rest/api/content/bulk/page/delete/limits',
    method: 'GET',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Fetches root (top-level) pages in a space with hasChildren flags. Uses bulk permission checking for optimal
 * performance. Uses cursor (keyset) pagination: pages are ordered by id and the response includes a 'nextCursor' token
 * (null when there are no further results). Omit 'cursor' (or pass an empty value) to fetch the first batch.
 */
export async function getRootPages(
  client: Client,
  parameters: GetRootPages,
  options?: RequestOptions,
): Promise<unknown> {
  const config: SendRequestOptions<unknown> = {
    url: `/rest/api/content/bulk/page/space/${encodeURIComponent(parameters.spaceKey)}/root`,
    method: 'GET',
    searchParams: {
      cursor: parameters.cursor,
      limit: parameters.limit,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Previews a bulk delete operation without actually deleting any pages. Returns counts of how many pages the current
 * user can delete vs. how many will be 'left behind' (re-parented) due to permission restrictions.
 *
 * Accepts the same request body as the bulk delete endpoint. For entries with deleteAllDescendants=true, the server
 * checks which descendant pages the user lacks permission to delete. Those pages will be re-parented rather than
 * trashed during the actual delete operation.
 *
 * Example request body:
 *
 * ```json
 * [
 *   { "contentId": 12345, "deleteAllDescendants": true },
 *   { "contentId": 67890, "deleteAllDescendants": false }
 * ]
 * ```
 */
export async function previewBulkDelete(
  client: Client,
  parameters: PreviewBulkDelete,
  options?: RequestOptions,
): Promise<unknown> {
  const config: SendRequestOptions<unknown> = {
    url: '/rest/api/content/bulk/page/delete/preview',
    method: 'POST',
    body: parameters.body,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}
