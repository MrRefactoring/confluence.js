import { requestPages, type PaginatedResponse } from '#/core/paginatedResponse';
import { stringify } from '#/cql';
import { ContentGetSchema, type ContentGet } from '../models/contentGet';
import { ContentSchema, type Content } from '../models/content';
import { HistorySchema, type History } from '../models/history';
import { MacroInstanceSchema, type MacroInstance } from '../models/macroInstance';
import { ScanContentSchema, type ScanContent } from '../models/scanContent';
import { ContentByCQLSchema, type ContentByCQL } from '../models/contentByCQL';
import type { GetContent } from '../parameters/getContent';
import type { CreateContent } from '../parameters/createContent';
import type { GetContentById } from '../parameters/getContentById';
import type { DeleteContent } from '../parameters/deleteContent';
import type { GetHistory } from '../parameters/getHistory';
import type { GetMacroBodyByMacroId } from '../parameters/getMacroBodyByMacroId';
import type { ScanContent as ScanContentParameters } from '../parameters/scanContent';
import type { SearchContentByCQL } from '../parameters/searchContentByCQL';
import type { UpdateContent } from '../parameters/updateContent';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Returns a paginated list of Content. Example request URI(s):
 *
 * - `http://example.com/confluence/rest/api/content?spaceKey=TST&title=Cheese&expand=space,body.view,version,container`
 * - `http://example.com/confluence/rest/api/content?type=blogpost&spaceKey=TST&title=Bacon&postingDay=2014-02-13&expand=space,body.view,version,container`
 */
export function getContent(
  client: Client,
  parameters?: GetContent,
  options?: RequestOptions,
): PaginatedResponse<ContentGet> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetContent;

      const config: SendRequestOptions<ContentGet> = {
        url: '/rest/api/content',
        method: 'GET',
        searchParams: {
          spaceKey: parameters.spaceKey,
          xoauth_requestor_id: parameters.xoauthRequestorId,
          expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
          limit: parameters.limit,
          start: parameters.start,
          postingDay: parameters.postingDay,
          ids: parameters.ids,
          title: parameters.title,
          type: parameters.type,
          status: parameters.status,
        },
        schema: ContentGetSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Creates a new piece of Content or publishes the draft if the content id is present. For the case publishing draft, a
 * new piece of content will be created and all metadata from the draft will be transferred into the newly created
 * content.
 */
export async function createContent(
  client: Client,
  parameters: CreateContent,
  options?: RequestOptions,
): Promise<Content> {
  const config: SendRequestOptions<Content> = {
    url: '/rest/api/content',
    method: 'POST',
    searchParams: {
      expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
      status: parameters.status,
    },
    body: parameters.body,
    schema: ContentSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns a piece of Content. Example request URI(s):
 *
 * - `http://example.com/confluence/rest/api/content/1234?expand=space,body.view,version,container`
 * - `http://example.com/confluence/rest/api/content/1234?status=any`
 */
export async function getContentById(
  client: Client,
  parameters: GetContentById,
  options?: RequestOptions,
): Promise<Content> {
  const config: SendRequestOptions<Content> = {
    url: `/rest/api/content/${encodeURIComponent(parameters.id)}`,
    method: 'GET',
    searchParams: {
      xoauth_requestor_id: parameters.xoauthRequestorId,
      expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
      version: parameters.version,
      status: parameters.status,
    },
    schema: ContentSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Trashes or purges a piece of Content, based on its ContentType and ContentStatus.
 *
 * There are three cases:
 *
 * - If the content is trashable and its status is current, it will be trashed.
 * - If the content is trashable, its status is trashed and the status query parameter in the request is trashed, the
 *   content will be purged from the trash and deleted permanently.
 * - If the content is not trashable it will be deleted permanently without being trashed.
 */
export async function deleteContent(
  client: Client,
  parameters: DeleteContent,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/content/${encodeURIComponent(parameters.id)}`,
    method: 'DELETE',
    searchParams: {
      status: parameters.status,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns the history of a particular piece of content. Example request URI(s):
 *
 * - `http://example.com/confluence/rest/api/content/1234/history`
 * - `http://example.com/confluence/rest/api/content/1234/history?expand=previousVersion,nextVersion,lastUpdated`
 * - `http://example.com/confluence/rest/api/content/1234/history?cql=creator=currentUser()&cqlcontext={"spaceKey":"TST",
 *   "contentId":"55"}&expand=previousVersion,nextVersion,lastUpdated`
 * - `http://example.com/confluence/rest/api/content/1234/history?cql=creator=currentUser()&cqlcontext={"spaceKey":"TST",
 *   "contentId":"55"}&expand=previousVersion,nextVersion,lastUpdated&start=0&limit=10`
 */
export async function getHistory(client: Client, parameters: GetHistory, options?: RequestOptions): Promise<History> {
  const config: SendRequestOptions<History> = {
    url: `/rest/api/content/${encodeURIComponent(parameters.id)}/history`,
    method: 'GET',
    searchParams: {
      expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
    },
    schema: HistorySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns the body of a macro (in storage format) with the given id. This resource is primarily used by connect
 * applications that require the body of macro to perform their work.
 *
 * When content is created, if no macroId is specified, then Confluence will generate a random id. The id is persisted
 * as the content is saved and only modified by Confluence if there are conflicting IDs.
 *
 * To preserve backwards compatibility this resource will also match on the hash of the macro body, even if a macroId is
 * found. This check will become redundant as pages get macroId's generated for them and transparently propagate out to
 * all instances.
 */
export async function getMacroBodyByMacroId(
  client: Client,
  parameters: GetMacroBodyByMacroId,
  options?: RequestOptions,
): Promise<MacroInstance> {
  const config: SendRequestOptions<MacroInstance> = {
    url: `/rest/api/content/${encodeURIComponent(parameters.id)}/history/${encodeURIComponent(parameters.version)}/macro/id/${encodeURIComponent(parameters.macroId)}`,
    method: 'GET',
    schema: MacroInstanceSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns a paginated list of Content. Example request URI(s):
 *
 * - `http://example.com/confluence/rest/api/content/scan?spaceKey=TST&limit=100&expand=space,body.view,version,container`
 * - `http://example.com/confluence/rest/api/content/scan?limit=100&expand=space,body.view,version,container`
 */
export function scanContent(
  client: Client,
  parameters?: ScanContentParameters,
  options?: RequestOptions,
): PaginatedResponse<ScanContent> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as ScanContentParameters;

      const config: SendRequestOptions<ScanContent> = {
        url: '/rest/api/content/scan',
        method: 'GET',
        searchParams: {
          cursor: parameters.cursor,
          spaceKey: parameters.spaceKey,
          expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
          limit: parameters.limit,
          type: parameters.type,
          status: parameters.status,
        },
        schema: ScanContentSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Fetch a list of content using the Confluence Query Language (CQL). See: [Advanced searching using
 * CQL](https://developer.atlassian.com/display/CONFDEV/Advanced+Searching+using+CQL)
 *
 * Example request URI(s):
 *
 * - `http://localhost:8080/confluence/rest/api/content/search?cql=creator=currentUser()&cqlcontext={"spaceKey":"TST",
 *   "contentId":"55"}`
 * - `http://localhost:8080/confluence/rest/api/content/search?cql=space=DEV AND
 *   label=docs&expand=space,metadata.labels&limit=10`
 */
export function searchContentByCQL(
  client: Client,
  parameters?: SearchContentByCQL,
  options?: RequestOptions,
): PaginatedResponse<ContentByCQL> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as SearchContentByCQL;

      const config: SendRequestOptions<ContentByCQL> = {
        url: '/rest/api/content/search',
        method: 'GET',
        searchParams: {
          cqlcontext: parameters.cqlcontext,
          xoauth_requestor_id: parameters.xoauthRequestorId,
          expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
          limit: parameters.limit,
          start: parameters.start,
          cql: parameters.cql === undefined ? undefined : stringify(parameters.cql),
        },
        schema: ContentByCQLSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Updates a piece of Content, including changes to content status.
 *
 * To update a piece of content you must increment the `version.number`, supplying the number of the version you are
 * creating. The `title` property can be updated on all content, `body` can be updated on all content that has a body
 * (not attachments). For instance to update the content of a blogpost that currently has version 1:
 *
 * `PUT /rest/api/content/456`
 *
 * ```json
 * {
 *   "version": {
 *     "number": 2
 *   },
 *   "title": "My new title",
 *   "type": "page",
 *   "body": {
 *     "storage": {
 *       "value": "<p>New page data.</p>",
 *       "representation": "storage"
 *     }
 *   }
 * }
 * ```
 *
 * To update a page and change its parent page, supply the `ancestors` property with the request with the parent as the
 * first ancestor i.e. to move a page to be a child of page with ID 789:
 *
 * `PUT /rest/api/content/456`
 *
 * ```json
 * {
 *   "version": {
 *     "number": 2
 *   },
 *   "ancestors": [{ "id": 789 }],
 *   "type": "page",
 *   "body": {
 *     "storage": {
 *       "value": "<p>New page data.</p>",
 *       "representation": "storage"
 *     }
 *   }
 * }
 * ```
 *
 * Changing status
 *
 * To restore a piece of content that has the status of trashed the content must have it's `version` incremented, and
 * `status` set to `current`. No other field modifications will be performed when restoring a piece of content from the
 * trash.
 *
 * Request example to restore from trash: `{"id": "557059","status": "current","version": {"number": 2}}`
 *
 * If the content you're updating has a draft, specifying `status=draft` will delete that draft and the `body` of the
 * content will be replaced with the `body` specified in the request.
 *
 * Request example to delete a draft:
 *
 * `PUT: http://localhost:9096/confluence/rest/api/content/2149384202?status=draft`
 *
 * ```json
 * {
 *   "id": "2149384202",
 *   "status": "current",
 *   "version": {
 *     "number": 4
 *   },
 *   "space": {
 *     "key": "TST"
 *   },
 *   "type": "page",
 *   "title": "page title",
 *   "body": {
 *     "storage": {
 *       "value": "<p>New page data.</p>",
 *       "representation": "storage"
 *     }
 *   }
 * }
 * ```
 *
 * Changing page position
 *
 * To set page position, supply the `position` property in the request body with a positive integer. Content with unset
 * positions will have a `position` value of -1. To unset a content position, supply `position` property with -1.
 *
 * Request example to set page position to 1
 *
 * `PUT /rest/api/content/2149384202`
 *
 * ```json
 * {
 *   "id": "2149384202",
 *   "version": {
 *     "number": 2
 *   },
 *   "type": "page",
 *   "title": "page title",
 *   "position": 1
 * }
 * ```
 *
 * Request example to unset page position
 *
 * `PUT /rest/api/content/2149384202`
 *
 * ```json
 * {
 *   "id": "2149384202",
 *   "version": {
 *     "number": 2
 *   },
 *   "type": "page",
 *   "position": -1
 * }
 * ```
 */
export async function updateContent(
  client: Client,
  parameters: UpdateContent,
  options?: RequestOptions,
): Promise<Content> {
  const config: SendRequestOptions<Content> = {
    url: `/rest/api/content/${encodeURIComponent(parameters.contentId)}`,
    method: 'PUT',
    searchParams: {
      asyncReconciliation: parameters.asyncReconciliation,
      conflictPolicy: parameters.conflictPolicy,
      status: parameters.status,
    },
    body: parameters.body,
    schema: ContentSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}
