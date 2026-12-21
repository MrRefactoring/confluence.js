import { requestPages, type PaginatedResponse } from '#/core/paginatedResponse';
import { WhiteboardDirectChildrenSchema, type WhiteboardDirectChildren } from '../models/whiteboardDirectChildren';
import { DatabaseDirectChildrenSchema, type DatabaseDirectChildren } from '../models/databaseDirectChildren';
import { SmartLinkDirectChildrenSchema, type SmartLinkDirectChildren } from '../models/smartLinkDirectChildren';
import { FolderDirectChildrenSchema, type FolderDirectChildren } from '../models/folderDirectChildren';
import { ChildPagesSchema, type ChildPages } from '../models/childPages';
import { ChildCustomContentGetSchema, type ChildCustomContentGet } from '../models/childCustomContentGet';
import { PageDirectChildrenSchema, type PageDirectChildren } from '../models/pageDirectChildren';
import type { GetWhiteboardDirectChildren } from '../parameters/getWhiteboardDirectChildren';
import type { GetDatabaseDirectChildren } from '../parameters/getDatabaseDirectChildren';
import type { GetSmartLinkDirectChildren } from '../parameters/getSmartLinkDirectChildren';
import type { GetFolderDirectChildren } from '../parameters/getFolderDirectChildren';
import type { GetChildPages } from '../parameters/getChildPages';
import type { GetChildCustomContent } from '../parameters/getChildCustomContent';
import type { GetPageDirectChildren } from '../parameters/getPageDirectChildren';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Returns all children for given whiteboard id in the content tree. The number of results is limited by the `limit`
 * parameter and additional results (if available) will be available through the `next` URL present in the `Link`
 * response header.
 *
 * The following types of content will be returned:
 *
 * - Database
 * - Embed
 * - Folder
 * - Page
 * - Whiteboard
 *
 * This endpoint returns minimal information about each child. To fetch more details, use a related endpoint based on
 * the content type, such as:
 *
 * - [Get database by
 *   id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-database/#api-databases-id-get)
 * - [Get embed by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-smart-link/#api-embeds-id-get)
 * - [Get folder by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-folder/#api-folders-id-get)
 * - [Get page by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-page/#api-pages-id-get)
 * - [Get whiteboard by
 *   id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-whiteboard/#api-whiteboards-id-get).
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can
 * use' global permission). Only content that the user has permission to view will be returned.
 */
export function getWhiteboardDirectChildren(
  client: Client,
  parameters: GetWhiteboardDirectChildren,
  options?: RequestOptions,
): PaginatedResponse<WhiteboardDirectChildren> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetWhiteboardDirectChildren;

      const config: SendRequestOptions<WhiteboardDirectChildren> = {
        url: `/wiki/api/v2/whiteboards/${parameters.id}/direct-children`,
        method: 'GET',
        useLinkHeader: true,
        searchParams: {
          cursor: parameters.cursor,
          limit: parameters.limit,
          sort: parameters.sort,
        },
        schema: WhiteboardDirectChildrenSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Returns all children for given database id in the content tree. The number of results is limited by the `limit`
 * parameter and additional results (if available) will be available through the `next` URL present in the `Link`
 * response header.
 *
 * The following types of content will be returned:
 *
 * - Database
 * - Embed
 * - Folder
 * - Page
 * - Whiteboard
 *
 * This endpoint returns minimal information about each child. To fetch more details, use a related endpoint based on
 * the content type, such as:
 *
 * - [Get database by
 *   id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-database/#api-databases-id-get)
 * - [Get embed by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-smart-link/#api-embeds-id-get)
 * - [Get folder by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-folder/#api-folders-id-get)
 * - [Get page by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-page/#api-pages-id-get)
 * - [Get whiteboard by
 *   id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-whiteboard/#api-whiteboards-id-get).
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can
 * use' global permission). Only content that the user has permission to view will be returned.
 */
export function getDatabaseDirectChildren(
  client: Client,
  parameters: GetDatabaseDirectChildren,
  options?: RequestOptions,
): PaginatedResponse<DatabaseDirectChildren> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetDatabaseDirectChildren;

      const config: SendRequestOptions<DatabaseDirectChildren> = {
        url: `/wiki/api/v2/databases/${parameters.id}/direct-children`,
        method: 'GET',
        useLinkHeader: true,
        searchParams: {
          cursor: parameters.cursor,
          limit: parameters.limit,
          sort: parameters.sort,
        },
        schema: DatabaseDirectChildrenSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Returns all children for given smart link id in the content tree. The number of results is limited by the `limit`
 * parameter and additional results (if available) will be available through the `next` URL present in the `Link`
 * response header.
 *
 * The following types of content will be returned:
 *
 * - Database
 * - Embed
 * - Folder
 * - Page
 * - Whiteboard
 *
 * This endpoint returns minimal information about each child. To fetch more details, use a related endpoint based on
 * the content type, such as:
 *
 * - [Get database by
 *   id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-database/#api-databases-id-get)
 * - [Get embed by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-smart-link/#api-embeds-id-get)
 * - [Get folder by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-folder/#api-folders-id-get)
 * - [Get page by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-page/#api-pages-id-get)
 * - [Get whiteboard by
 *   id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-whiteboard/#api-whiteboards-id-get).
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can
 * use' global permission). Only content that the user has permission to view will be returned.
 */
export function getSmartLinkDirectChildren(
  client: Client,
  parameters: GetSmartLinkDirectChildren,
  options?: RequestOptions,
): PaginatedResponse<SmartLinkDirectChildren> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetSmartLinkDirectChildren;

      const config: SendRequestOptions<SmartLinkDirectChildren> = {
        url: `/wiki/api/v2/embeds/${parameters.id}/direct-children`,
        method: 'GET',
        useLinkHeader: true,
        searchParams: {
          cursor: parameters.cursor,
          limit: parameters.limit,
          sort: parameters.sort,
        },
        schema: SmartLinkDirectChildrenSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Returns all children for given folder id in the content tree. The number of results is limited by the `limit`
 * parameter and additional results (if available) will be available through the `next` URL present in the `Link`
 * response header.
 *
 * The following types of content will be returned:
 *
 * - Database
 * - Embed
 * - Folder
 * - Page
 * - Whiteboard
 *
 * This endpoint returns minimal information about each child. To fetch more details, use a related endpoint based on
 * the content type, such as:
 *
 * - [Get database by
 *   id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-database/#api-databases-id-get)
 * - [Get embed by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-smart-link/#api-embeds-id-get)
 * - [Get folder by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-folder/#api-folders-id-get)
 * - [Get page by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-page/#api-pages-id-get)
 * - [Get whiteboard by
 *   id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-whiteboard/#api-whiteboards-id-get).
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can
 * use' global permission). Only content that the user has permission to view will be returned.
 */
export function getFolderDirectChildren(
  client: Client,
  parameters: GetFolderDirectChildren,
  options?: RequestOptions,
): PaginatedResponse<FolderDirectChildren> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetFolderDirectChildren;

      const config: SendRequestOptions<FolderDirectChildren> = {
        url: `/wiki/api/v2/folders/${parameters.id}/direct-children`,
        method: 'GET',
        useLinkHeader: true,
        searchParams: {
          cursor: parameters.cursor,
          limit: parameters.limit,
          sort: parameters.sort,
        },
        schema: FolderDirectChildrenSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Returns all child pages for given page id. The number of results is limited by the `limit` parameter and additional
 * results (if available) will be available through the `next` URL present in the `Link` response header.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can
 * use' global permission). Only pages that the user has permission to view will be returned.
 *
 * @deprecated Deprecated by Atlassian.
 */
export function getChildPages(
  client: Client,
  parameters: GetChildPages,
  options?: RequestOptions,
): PaginatedResponse<ChildPages> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetChildPages;

      const config: SendRequestOptions<ChildPages> = {
        url: `/wiki/api/v2/pages/${parameters.id}/children`,
        method: 'GET',
        useLinkHeader: true,
        searchParams: {
          cursor: parameters.cursor,
          limit: parameters.limit,
          sort: parameters.sort,
        },
        schema: ChildPagesSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Returns all child custom content for given custom content id. The number of results is limited by the `limit`
 * parameter and additional results (if available) will be available through the `next` URL present in the `Link`
 * response header.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can
 * use' global permission). Only custom content that the user has permission to view will be returned.
 */
export function getChildCustomContent(
  client: Client,
  parameters: GetChildCustomContent,
  options?: RequestOptions,
): PaginatedResponse<ChildCustomContentGet> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetChildCustomContent;

      const config: SendRequestOptions<ChildCustomContentGet> = {
        url: `/wiki/api/v2/custom-content/${parameters.id}/children`,
        method: 'GET',
        useLinkHeader: true,
        searchParams: {
          cursor: parameters.cursor,
          limit: parameters.limit,
          sort: parameters.sort,
        },
        schema: ChildCustomContentGetSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Returns all children for given page id in the content tree. The number of results is limited by the `limit` parameter
 * and additional results (if available) will be available through the `next` URL present in the `Link` response
 * header.
 *
 * The following types of content will be returned:
 *
 * - Database
 * - Embed
 * - Folder
 * - Page
 * - Whiteboard
 *
 * This endpoint returns minimal information about each child. To fetch more details, use a related endpoint based on
 * the content type, such as:
 *
 * - [Get database by
 *   id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-database/#api-databases-id-get)
 * - [Get embed by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-smart-link/#api-embeds-id-get)
 * - [Get folder by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-folder/#api-folders-id-get)
 * - [Get page by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-page/#api-pages-id-get)
 * - [Get whiteboard by
 *   id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-whiteboard/#api-whiteboards-id-get).
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can
 * use' global permission). Only content that the user has permission to view will be returned.
 */
export function getPageDirectChildren(
  client: Client,
  parameters: GetPageDirectChildren,
  options?: RequestOptions,
): PaginatedResponse<PageDirectChildren> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetPageDirectChildren;

      const config: SendRequestOptions<PageDirectChildren> = {
        url: `/wiki/api/v2/pages/${parameters.id}/direct-children`,
        method: 'GET',
        useLinkHeader: true,
        searchParams: {
          cursor: parameters.cursor,
          limit: parameters.limit,
          sort: parameters.sort,
        },
        schema: PageDirectChildrenSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}
