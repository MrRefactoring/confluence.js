import { requestPages, type PaginatedResponse } from '#/core/paginatedResponse';
import { RestrictionStateSchema, type RestrictionState } from '../models/restrictionState';
import { PagePermissionsSchema, type PagePermissions } from '../models/pagePermissions';
import { ContentPermissionsSchema, type ContentPermissions } from '../models/contentPermissions';
import { BlogPostPermissionsSchema, type BlogPostPermissions } from '../models/blogPostPermissions';
import { DatabasePermissionsSchema, type DatabasePermissions } from '../models/databasePermissions';
import { WhiteboardPermissionsSchema, type WhiteboardPermissions } from '../models/whiteboardPermissions';
import { FolderPermissionsSchema, type FolderPermissions } from '../models/folderPermissions';
import { SlidePermissionsSchema, type SlidePermissions } from '../models/slidePermissions';
import type { GetPageRestrictionState } from '../parameters/getPageRestrictionState';
import type { SetPageRestrictionState } from '../parameters/setPageRestrictionState';
import type { GetBlogPostRestrictionState } from '../parameters/getBlogPostRestrictionState';
import type { SetBlogPostRestrictionState } from '../parameters/setBlogPostRestrictionState';
import type { GetDatabaseRestrictionState } from '../parameters/getDatabaseRestrictionState';
import type { SetDatabaseRestrictionState } from '../parameters/setDatabaseRestrictionState';
import type { GetWhiteboardRestrictionState } from '../parameters/getWhiteboardRestrictionState';
import type { SetWhiteboardRestrictionState } from '../parameters/setWhiteboardRestrictionState';
import type { GetFolderRestrictionState } from '../parameters/getFolderRestrictionState';
import type { SetFolderRestrictionState } from '../parameters/setFolderRestrictionState';
import type { GetSlideRestrictionState } from '../parameters/getSlideRestrictionState';
import type { SetSlideRestrictionState } from '../parameters/setSlideRestrictionState';
import type { GetPagePermissions } from '../parameters/getPagePermissions';
import type { AddPagePermissions } from '../parameters/addPagePermissions';
import type { SetPagePermissions } from '../parameters/setPagePermissions';
import type { DeletePagePermissions } from '../parameters/deletePagePermissions';
import type { GetBlogPostPermissions } from '../parameters/getBlogPostPermissions';
import type { AddBlogPostPermissions } from '../parameters/addBlogPostPermissions';
import type { SetBlogPostPermissions } from '../parameters/setBlogPostPermissions';
import type { DeleteBlogPostPermissions } from '../parameters/deleteBlogPostPermissions';
import type { GetDatabasePermissions } from '../parameters/getDatabasePermissions';
import type { AddDatabasePermissions } from '../parameters/addDatabasePermissions';
import type { SetDatabasePermissions } from '../parameters/setDatabasePermissions';
import type { DeleteDatabasePermissions } from '../parameters/deleteDatabasePermissions';
import type { GetWhiteboardPermissions } from '../parameters/getWhiteboardPermissions';
import type { AddWhiteboardPermissions } from '../parameters/addWhiteboardPermissions';
import type { SetWhiteboardPermissions } from '../parameters/setWhiteboardPermissions';
import type { DeleteWhiteboardPermissions } from '../parameters/deleteWhiteboardPermissions';
import type { GetFolderPermissions } from '../parameters/getFolderPermissions';
import type { AddFolderPermissions } from '../parameters/addFolderPermissions';
import type { SetFolderPermissions } from '../parameters/setFolderPermissions';
import type { DeleteFolderPermissions } from '../parameters/deleteFolderPermissions';
import type { GetSlidePermissions } from '../parameters/getSlidePermissions';
import type { AddSlidePermissions } from '../parameters/addSlidePermissions';
import type { SetSlidePermissions } from '../parameters/setSlidePermissions';
import type { DeleteSlidePermissions } from '../parameters/deleteSlidePermissions';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Returns the restriction state of a page.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the page.
 */
export async function getPageRestrictionState(
  client: Client,
  parameters: GetPageRestrictionState,
  options?: RequestOptions,
): Promise<RestrictionState> {
  const config: SendRequestOptions<RestrictionState> = {
    url: `/wiki/api/v2/pages/${parameters.id}/restriction-state`,
    method: 'GET',
    schema: RestrictionStateSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Sets the restriction state of a page.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the page or administer the
 * space.
 */
export async function setPageRestrictionState(
  client: Client,
  parameters: SetPageRestrictionState,
  options?: RequestOptions,
): Promise<RestrictionState> {
  const config: SendRequestOptions<RestrictionState> = {
    url: `/wiki/api/v2/pages/${parameters.id}/restriction-state`,
    method: 'PUT',
    searchParams: {
      'allow-self-lockout': parameters.allowSelfLockout,
    },
    body: {
      state: parameters.state,
    },
    schema: RestrictionStateSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns the restriction state of a blog post.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the blog post.
 */
export async function getBlogPostRestrictionState(
  client: Client,
  parameters: GetBlogPostRestrictionState,
  options?: RequestOptions,
): Promise<RestrictionState> {
  const config: SendRequestOptions<RestrictionState> = {
    url: `/wiki/api/v2/blogposts/${parameters.id}/restriction-state`,
    method: 'GET',
    schema: RestrictionStateSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Sets the restriction state of a blog post.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the blog post or administer
 * the space.
 */
export async function setBlogPostRestrictionState(
  client: Client,
  parameters: SetBlogPostRestrictionState,
  options?: RequestOptions,
): Promise<RestrictionState> {
  const config: SendRequestOptions<RestrictionState> = {
    url: `/wiki/api/v2/blogposts/${parameters.id}/restriction-state`,
    method: 'PUT',
    searchParams: {
      'allow-self-lockout': parameters.allowSelfLockout,
    },
    body: {
      state: parameters.state,
    },
    schema: RestrictionStateSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns the restriction state of a database.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the database.
 */
export async function getDatabaseRestrictionState(
  client: Client,
  parameters: GetDatabaseRestrictionState,
  options?: RequestOptions,
): Promise<RestrictionState> {
  const config: SendRequestOptions<RestrictionState> = {
    url: `/wiki/api/v2/databases/${parameters.id}/restriction-state`,
    method: 'GET',
    schema: RestrictionStateSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Sets the restriction state of a database.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the database or administer
 * the space.
 */
export async function setDatabaseRestrictionState(
  client: Client,
  parameters: SetDatabaseRestrictionState,
  options?: RequestOptions,
): Promise<RestrictionState> {
  const config: SendRequestOptions<RestrictionState> = {
    url: `/wiki/api/v2/databases/${parameters.id}/restriction-state`,
    method: 'PUT',
    searchParams: {
      'allow-self-lockout': parameters.allowSelfLockout,
    },
    body: {
      state: parameters.state,
    },
    schema: RestrictionStateSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns the restriction state of a whiteboard.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the whiteboard.
 */
export async function getWhiteboardRestrictionState(
  client: Client,
  parameters: GetWhiteboardRestrictionState,
  options?: RequestOptions,
): Promise<RestrictionState> {
  const config: SendRequestOptions<RestrictionState> = {
    url: `/wiki/api/v2/whiteboards/${parameters.id}/restriction-state`,
    method: 'GET',
    schema: RestrictionStateSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Sets the restriction state of a whiteboard.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the whiteboard or
 * administer the space.
 */
export async function setWhiteboardRestrictionState(
  client: Client,
  parameters: SetWhiteboardRestrictionState,
  options?: RequestOptions,
): Promise<RestrictionState> {
  const config: SendRequestOptions<RestrictionState> = {
    url: `/wiki/api/v2/whiteboards/${parameters.id}/restriction-state`,
    method: 'PUT',
    searchParams: {
      'allow-self-lockout': parameters.allowSelfLockout,
    },
    body: {
      state: parameters.state,
    },
    schema: RestrictionStateSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns the restriction state of a folder.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the folder.
 */
export async function getFolderRestrictionState(
  client: Client,
  parameters: GetFolderRestrictionState,
  options?: RequestOptions,
): Promise<RestrictionState> {
  const config: SendRequestOptions<RestrictionState> = {
    url: `/wiki/api/v2/folders/${parameters.id}/restriction-state`,
    method: 'GET',
    schema: RestrictionStateSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Sets the restriction state of a folder.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the folder or administer
 * the space.
 */
export async function setFolderRestrictionState(
  client: Client,
  parameters: SetFolderRestrictionState,
  options?: RequestOptions,
): Promise<RestrictionState> {
  const config: SendRequestOptions<RestrictionState> = {
    url: `/wiki/api/v2/folders/${parameters.id}/restriction-state`,
    method: 'PUT',
    searchParams: {
      'allow-self-lockout': parameters.allowSelfLockout,
    },
    body: {
      state: parameters.state,
    },
    schema: RestrictionStateSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns the restriction state of a slide.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the slide.
 */
export async function getSlideRestrictionState(
  client: Client,
  parameters: GetSlideRestrictionState,
  options?: RequestOptions,
): Promise<RestrictionState> {
  const config: SendRequestOptions<RestrictionState> = {
    url: `/wiki/api/v2/slides/${parameters.id}/restriction-state`,
    method: 'GET',
    schema: RestrictionStateSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Sets the restriction state of a slide.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the slide or administer the
 * space.
 */
export async function setSlideRestrictionState(
  client: Client,
  parameters: SetSlideRestrictionState,
  options?: RequestOptions,
): Promise<RestrictionState> {
  const config: SendRequestOptions<RestrictionState> = {
    url: `/wiki/api/v2/slides/${parameters.id}/restriction-state`,
    method: 'PUT',
    searchParams: {
      'allow-self-lockout': parameters.allowSelfLockout,
    },
    body: {
      state: parameters.state,
    },
    schema: RestrictionStateSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns the direct content permissions on a page with optional filtering by operation, principal-type, and
 * principal-id. Results are cursor-paginated (max 250 per page).
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the page.
 */
export function getPagePermissions(
  client: Client,
  parameters: GetPagePermissions,
  options?: RequestOptions,
): PaginatedResponse<PagePermissions> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetPagePermissions;

      const config: SendRequestOptions<PagePermissions> = {
        url: `/wiki/api/v2/pages/${parameters.id}/permissions`,
        method: 'GET',
        useLinkHeader: true,
        searchParams: {
          operation: parameters.operation,
          'principal-type': parameters.principalType,
          'principal-id': parameters.principalId,
          cursor: parameters.cursor,
          limit: parameters.limit,
        },
        schema: PagePermissionsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Adds or replaces direct content permissions for the specified principals on a page. Permissions for other principals
 * are preserved; use `PUT` to replace all permissions at once.
 *
 * A principal can hold only one `read` or `update` permission. Adding `read` for a principal that currently has
 * `update` downgrades that principal to `read`; adding `update` upgrades them. If the same request contains both
 * operations for a principal, `update` takes precedence.
 *
 * Reasserting a principal's existing permission is idempotent and returns a successful response without creating a
 * duplicate entry.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the page or administer the
 * space.
 */
export async function addPagePermissions(
  client: Client,
  parameters: AddPagePermissions,
  options?: RequestOptions,
): Promise<ContentPermissions> {
  const config: SendRequestOptions<ContentPermissions> = {
    url: `/wiki/api/v2/pages/${parameters.id}/permissions`,
    method: 'POST',
    searchParams: {
      'allow-self-lockout': parameters.allowSelfLockout,
    },
    body: {
      permissions: parameters.permissions,
    },
    schema: ContentPermissionsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Replaces all direct content permissions on a page with the provided set. Any permissions not included in the request
 * body are removed.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the page or administer the
 * space.
 */
export async function setPagePermissions(
  client: Client,
  parameters: SetPagePermissions,
  options?: RequestOptions,
): Promise<ContentPermissions> {
  const config: SendRequestOptions<ContentPermissions> = {
    url: `/wiki/api/v2/pages/${parameters.id}/permissions`,
    method: 'PUT',
    searchParams: {
      'allow-self-lockout': parameters.allowSelfLockout,
    },
    body: {
      permissions: parameters.permissions,
    },
    schema: ContentPermissionsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes direct content permissions from a page. Filters narrow the deletion scope; omitting all filters deletes all
 * direct permissions.
 *
 * The following filter combinations are supported:
 *
 * - No filters: deletes all direct permissions.
 * - `principal-type` + `principal-id`: deletes the principal's direct `read` or `update` permission.
 * - `operation` + `principal-type` + `principal-id`: deletes the permission only when its operation matches.
 *
 * Providing `operation` without `principal-type`/`principal-id`, or providing only one of
 * `principal-type`/`principal-id`, returns a 400 error.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the page or administer the
 * space.
 */
export async function deletePagePermissions(
  client: Client,
  parameters: DeletePagePermissions,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/wiki/api/v2/pages/${parameters.id}/permissions`,
    method: 'DELETE',
    searchParams: {
      operation: parameters.operation,
      'principal-type': parameters.principalType,
      'principal-id': parameters.principalId,
      'allow-self-lockout': parameters.allowSelfLockout,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns the direct content permissions on a blog post with optional filtering by operation, principal-type, and
 * principal-id. Results are cursor-paginated (max 250 per page).
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the blog post.
 */
export function getBlogPostPermissions(
  client: Client,
  parameters: GetBlogPostPermissions,
  options?: RequestOptions,
): PaginatedResponse<BlogPostPermissions> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetBlogPostPermissions;

      const config: SendRequestOptions<BlogPostPermissions> = {
        url: `/wiki/api/v2/blogposts/${parameters.id}/permissions`,
        method: 'GET',
        useLinkHeader: true,
        searchParams: {
          operation: parameters.operation,
          'principal-type': parameters.principalType,
          'principal-id': parameters.principalId,
          cursor: parameters.cursor,
          limit: parameters.limit,
        },
        schema: BlogPostPermissionsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Adds or replaces direct content permissions for the specified principals on a blog post. Permissions for other
 * principals are preserved; use `PUT` to replace all permissions at once.
 *
 * A principal can hold only one `read` or `update` permission. Adding `read` for a principal that currently has
 * `update` downgrades that principal to `read`; adding `update` upgrades them. If the same request contains both
 * operations for a principal, `update` takes precedence.
 *
 * Reasserting a principal's existing permission is idempotent and returns a successful response without creating a
 * duplicate entry.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the blog post or administer
 * the space.
 */
export async function addBlogPostPermissions(
  client: Client,
  parameters: AddBlogPostPermissions,
  options?: RequestOptions,
): Promise<ContentPermissions> {
  const config: SendRequestOptions<ContentPermissions> = {
    url: `/wiki/api/v2/blogposts/${parameters.id}/permissions`,
    method: 'POST',
    searchParams: {
      'allow-self-lockout': parameters.allowSelfLockout,
    },
    body: {
      permissions: parameters.permissions,
    },
    schema: ContentPermissionsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Replaces all direct content permissions on a blog post with the provided set. Any permissions not included in the
 * request body are removed.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the blog post or administer
 * the space.
 */
export async function setBlogPostPermissions(
  client: Client,
  parameters: SetBlogPostPermissions,
  options?: RequestOptions,
): Promise<ContentPermissions> {
  const config: SendRequestOptions<ContentPermissions> = {
    url: `/wiki/api/v2/blogposts/${parameters.id}/permissions`,
    method: 'PUT',
    searchParams: {
      'allow-self-lockout': parameters.allowSelfLockout,
    },
    body: {
      permissions: parameters.permissions,
    },
    schema: ContentPermissionsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes direct content permissions from a blog post. See `DELETE /pages/{id}/permissions` for filter semantics.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the blog post or administer
 * the space.
 */
export async function deleteBlogPostPermissions(
  client: Client,
  parameters: DeleteBlogPostPermissions,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/wiki/api/v2/blogposts/${parameters.id}/permissions`,
    method: 'DELETE',
    searchParams: {
      operation: parameters.operation,
      'principal-type': parameters.principalType,
      'principal-id': parameters.principalId,
      'allow-self-lockout': parameters.allowSelfLockout,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns the direct content permissions on a database with optional filtering. Results are cursor-paginated (max 250
 * per page).
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the database.
 */
export function getDatabasePermissions(
  client: Client,
  parameters: GetDatabasePermissions,
  options?: RequestOptions,
): PaginatedResponse<DatabasePermissions> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetDatabasePermissions;

      const config: SendRequestOptions<DatabasePermissions> = {
        url: `/wiki/api/v2/databases/${parameters.id}/permissions`,
        method: 'GET',
        useLinkHeader: true,
        searchParams: {
          operation: parameters.operation,
          'principal-type': parameters.principalType,
          'principal-id': parameters.principalId,
          cursor: parameters.cursor,
          limit: parameters.limit,
        },
        schema: DatabasePermissionsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Adds or replaces direct content permissions for the specified principals on a database. Permissions for other
 * principals are preserved; use `PUT` to replace all permissions at once.
 *
 * A principal can hold only one `read` or `update` permission. Adding `read` for a principal that currently has
 * `update` downgrades that principal to `read`; adding `update` upgrades them. If the same request contains both
 * operations for a principal, `update` takes precedence.
 *
 * Reasserting a principal's existing permission is idempotent and returns a successful response without creating a
 * duplicate entry.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the database or administer
 * the space.
 */
export async function addDatabasePermissions(
  client: Client,
  parameters: AddDatabasePermissions,
  options?: RequestOptions,
): Promise<ContentPermissions> {
  const config: SendRequestOptions<ContentPermissions> = {
    url: `/wiki/api/v2/databases/${parameters.id}/permissions`,
    method: 'POST',
    searchParams: {
      'allow-self-lockout': parameters.allowSelfLockout,
    },
    body: {
      permissions: parameters.permissions,
    },
    schema: ContentPermissionsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Replaces all direct content permissions on a database with the provided set.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the database or administer
 * the space.
 */
export async function setDatabasePermissions(
  client: Client,
  parameters: SetDatabasePermissions,
  options?: RequestOptions,
): Promise<ContentPermissions> {
  const config: SendRequestOptions<ContentPermissions> = {
    url: `/wiki/api/v2/databases/${parameters.id}/permissions`,
    method: 'PUT',
    searchParams: {
      'allow-self-lockout': parameters.allowSelfLockout,
    },
    body: {
      permissions: parameters.permissions,
    },
    schema: ContentPermissionsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes direct content permissions from a database. See `DELETE /pages/{id}/permissions` for filter semantics.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the database or administer
 * the space.
 */
export async function deleteDatabasePermissions(
  client: Client,
  parameters: DeleteDatabasePermissions,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/wiki/api/v2/databases/${parameters.id}/permissions`,
    method: 'DELETE',
    searchParams: {
      operation: parameters.operation,
      'principal-type': parameters.principalType,
      'principal-id': parameters.principalId,
      'allow-self-lockout': parameters.allowSelfLockout,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns the direct content permissions on a whiteboard with optional filtering. Results are cursor-paginated (max 250
 * per page).
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the whiteboard.
 */
export function getWhiteboardPermissions(
  client: Client,
  parameters: GetWhiteboardPermissions,
  options?: RequestOptions,
): PaginatedResponse<WhiteboardPermissions> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetWhiteboardPermissions;

      const config: SendRequestOptions<WhiteboardPermissions> = {
        url: `/wiki/api/v2/whiteboards/${parameters.id}/permissions`,
        method: 'GET',
        useLinkHeader: true,
        searchParams: {
          operation: parameters.operation,
          'principal-type': parameters.principalType,
          'principal-id': parameters.principalId,
          cursor: parameters.cursor,
          limit: parameters.limit,
        },
        schema: WhiteboardPermissionsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Adds or replaces direct content permissions for the specified principals on a whiteboard. Permissions for other
 * principals are preserved; use `PUT` to replace all permissions at once.
 *
 * A principal can hold only one `read` or `update` permission. Adding `read` for a principal that currently has
 * `update` downgrades that principal to `read`; adding `update` upgrades them. If the same request contains both
 * operations for a principal, `update` takes precedence.
 *
 * Reasserting a principal's existing permission is idempotent and returns a successful response without creating a
 * duplicate entry.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the whiteboard or
 * administer the space.
 */
export async function addWhiteboardPermissions(
  client: Client,
  parameters: AddWhiteboardPermissions,
  options?: RequestOptions,
): Promise<ContentPermissions> {
  const config: SendRequestOptions<ContentPermissions> = {
    url: `/wiki/api/v2/whiteboards/${parameters.id}/permissions`,
    method: 'POST',
    searchParams: {
      'allow-self-lockout': parameters.allowSelfLockout,
    },
    body: {
      permissions: parameters.permissions,
    },
    schema: ContentPermissionsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Replaces all direct content permissions on a whiteboard with the provided set.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the whiteboard or
 * administer the space.
 */
export async function setWhiteboardPermissions(
  client: Client,
  parameters: SetWhiteboardPermissions,
  options?: RequestOptions,
): Promise<ContentPermissions> {
  const config: SendRequestOptions<ContentPermissions> = {
    url: `/wiki/api/v2/whiteboards/${parameters.id}/permissions`,
    method: 'PUT',
    searchParams: {
      'allow-self-lockout': parameters.allowSelfLockout,
    },
    body: {
      permissions: parameters.permissions,
    },
    schema: ContentPermissionsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes direct content permissions from a whiteboard. See `DELETE /pages/{id}/permissions` for filter semantics.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the whiteboard or
 * administer the space.
 */
export async function deleteWhiteboardPermissions(
  client: Client,
  parameters: DeleteWhiteboardPermissions,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/wiki/api/v2/whiteboards/${parameters.id}/permissions`,
    method: 'DELETE',
    searchParams: {
      operation: parameters.operation,
      'principal-type': parameters.principalType,
      'principal-id': parameters.principalId,
      'allow-self-lockout': parameters.allowSelfLockout,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns the direct content permissions on a folder with optional filtering. Results are cursor-paginated (max 250 per
 * page).
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the folder.
 */
export function getFolderPermissions(
  client: Client,
  parameters: GetFolderPermissions,
  options?: RequestOptions,
): PaginatedResponse<FolderPermissions> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetFolderPermissions;

      const config: SendRequestOptions<FolderPermissions> = {
        url: `/wiki/api/v2/folders/${parameters.id}/permissions`,
        method: 'GET',
        useLinkHeader: true,
        searchParams: {
          operation: parameters.operation,
          'principal-type': parameters.principalType,
          'principal-id': parameters.principalId,
          cursor: parameters.cursor,
          limit: parameters.limit,
        },
        schema: FolderPermissionsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Adds or replaces direct content permissions for the specified principals on a folder. Permissions for other
 * principals are preserved; use `PUT` to replace all permissions at once.
 *
 * A principal can hold only one `read` or `update` permission. Adding `read` for a principal that currently has
 * `update` downgrades that principal to `read`; adding `update` upgrades them. If the same request contains both
 * operations for a principal, `update` takes precedence.
 *
 * Reasserting a principal's existing permission is idempotent and returns a successful response without creating a
 * duplicate entry.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the folder or administer
 * the space.
 */
export async function addFolderPermissions(
  client: Client,
  parameters: AddFolderPermissions,
  options?: RequestOptions,
): Promise<ContentPermissions> {
  const config: SendRequestOptions<ContentPermissions> = {
    url: `/wiki/api/v2/folders/${parameters.id}/permissions`,
    method: 'POST',
    searchParams: {
      'allow-self-lockout': parameters.allowSelfLockout,
    },
    body: {
      permissions: parameters.permissions,
    },
    schema: ContentPermissionsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Replaces all direct content permissions on a folder with the provided set.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the folder or administer
 * the space.
 */
export async function setFolderPermissions(
  client: Client,
  parameters: SetFolderPermissions,
  options?: RequestOptions,
): Promise<ContentPermissions> {
  const config: SendRequestOptions<ContentPermissions> = {
    url: `/wiki/api/v2/folders/${parameters.id}/permissions`,
    method: 'PUT',
    searchParams: {
      'allow-self-lockout': parameters.allowSelfLockout,
    },
    body: {
      permissions: parameters.permissions,
    },
    schema: ContentPermissionsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes direct content permissions from a folder. See `DELETE /pages/{id}/permissions` for filter semantics.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the folder or administer
 * the space.
 */
export async function deleteFolderPermissions(
  client: Client,
  parameters: DeleteFolderPermissions,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/wiki/api/v2/folders/${parameters.id}/permissions`,
    method: 'DELETE',
    searchParams: {
      operation: parameters.operation,
      'principal-type': parameters.principalType,
      'principal-id': parameters.principalId,
      'allow-self-lockout': parameters.allowSelfLockout,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns the direct content permissions on a slide with optional filtering. Results are cursor-paginated (max 250 per
 * page).
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the slide.
 */
export function getSlidePermissions(
  client: Client,
  parameters: GetSlidePermissions,
  options?: RequestOptions,
): PaginatedResponse<SlidePermissions> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetSlidePermissions;

      const config: SendRequestOptions<SlidePermissions> = {
        url: `/wiki/api/v2/slides/${parameters.id}/permissions`,
        method: 'GET',
        useLinkHeader: true,
        searchParams: {
          operation: parameters.operation,
          'principal-type': parameters.principalType,
          'principal-id': parameters.principalId,
          cursor: parameters.cursor,
          limit: parameters.limit,
        },
        schema: SlidePermissionsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Adds or replaces direct content permissions for the specified principals on a slide. Permissions for other principals
 * are preserved; use `PUT` to replace all permissions at once.
 *
 * A principal can hold only one `read` or `update` permission. Adding `read` for a principal that currently has
 * `update` downgrades that principal to `read`; adding `update` upgrades them. If the same request contains both
 * operations for a principal, `update` takes precedence.
 *
 * Reasserting a principal's existing permission is idempotent and returns a successful response without creating a
 * duplicate entry.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the slide or administer the
 * space.
 */
export async function addSlidePermissions(
  client: Client,
  parameters: AddSlidePermissions,
  options?: RequestOptions,
): Promise<ContentPermissions> {
  const config: SendRequestOptions<ContentPermissions> = {
    url: `/wiki/api/v2/slides/${parameters.id}/permissions`,
    method: 'POST',
    searchParams: {
      'allow-self-lockout': parameters.allowSelfLockout,
    },
    body: {
      permissions: parameters.permissions,
    },
    schema: ContentPermissionsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Replaces all direct content permissions on a slide with the provided set.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the slide or administer the
 * space.
 */
export async function setSlidePermissions(
  client: Client,
  parameters: SetSlidePermissions,
  options?: RequestOptions,
): Promise<ContentPermissions> {
  const config: SendRequestOptions<ContentPermissions> = {
    url: `/wiki/api/v2/slides/${parameters.id}/permissions`,
    method: 'PUT',
    searchParams: {
      'allow-self-lockout': parameters.allowSelfLockout,
    },
    body: {
      permissions: parameters.permissions,
    },
    schema: ContentPermissionsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes direct content permissions from a slide. See `DELETE /pages/{id}/permissions` for filter semantics.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the slide or administer the
 * space.
 */
export async function deleteSlidePermissions(
  client: Client,
  parameters: DeleteSlidePermissions,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/wiki/api/v2/slides/${parameters.id}/permissions`,
    method: 'DELETE',
    searchParams: {
      operation: parameters.operation,
      'principal-type': parameters.principalType,
      'principal-id': parameters.principalId,
      'allow-self-lockout': parameters.allowSelfLockout,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}
