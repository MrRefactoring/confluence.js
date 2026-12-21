import { requestPages, type PaginatedResponse } from '#/core/paginatedResponse';
import { ContentChildrenSchema, type ContentChildren } from '../models/contentChildren';
import { ChildrenOfTypeSchema, type ChildrenOfType } from '../models/childrenOfType';
import { ContentCommentsSchema, type ContentComments } from '../models/contentComments';
import type { GetContentChildren } from '../parameters/getContentChildren';
import type { GetChildrenOfType } from '../parameters/getChildrenOfType';
import type { GetContentComments } from '../parameters/getContentComments';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Returns a map of the direct children of a piece of Content. Content can have multiple types of children. For example,
 * a Page can have children that are also Pages, but it can also have Comments and Attachments.
 *
 * The types of the children returned is specified by the `expand` query parameter in the request. This parameter can
 * include expands for multiple child types. If no types are included in the `expand` parameter, the map returned will
 * just list the child types that are available to be expanded for the content referenced by the `id` path parameter.
 */
export function getContentChildren(
  client: Client,
  parameters: GetContentChildren,
  options?: RequestOptions,
): PaginatedResponse<ContentChildren> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetContentChildren;

      const config: SendRequestOptions<ContentChildren> = {
        url: `/rest/api/content/${encodeURIComponent(parameters.id)}/child`,
        method: 'GET',
        searchParams: {
          expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
          limit: parameters.limit,
          start: parameters.start,
          parentVersion: parameters.parentVersion,
        },
        schema: ContentChildrenSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Returns the direct children of a piece of Content, limited to a single child type.The types of the children returned
 * is specified by the "type" path parameter in the request.
 */
export function getChildrenOfType(
  client: Client,
  parameters: GetChildrenOfType,
  options?: RequestOptions,
): PaginatedResponse<ChildrenOfType> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetChildrenOfType;

      const config: SendRequestOptions<ChildrenOfType> = {
        url: `/rest/api/content/${encodeURIComponent(parameters.id)}/child/${encodeURIComponent(parameters.type)}`,
        method: 'GET',
        searchParams: {
          expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
          limit: parameters.limit,
          start: parameters.start,
          parentVersion: parameters.parentVersion,
        },
        schema: ChildrenOfTypeSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Returns the comments of a piece of Content. Example request URI(s):
 *
 * - `http://example.com/confluence/rest/api/content/1234/child/comment`
 * - `http://example.com/confluence/rest/api/content/1234/child/comment?expand=body.view`
 * - `http://example.com/confluence/rest/api/content/1234/child/comment?start=20&limit=10`
 * - `http://example.com/confluence/rest/api/content/1234/child/comment?location=footer&location=inline&location=resolved`
 * - `http://example.com/confluence/rest/api/content/1234/child/comment?expand=extensions.inlineProperties,extensions.resolution`
 */
export function getContentComments(
  client: Client,
  parameters: GetContentComments,
  options?: RequestOptions,
): PaginatedResponse<ContentComments> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetContentComments;

      const config: SendRequestOptions<ContentComments> = {
        url: `/rest/api/content/${encodeURIComponent(parameters.id)}/child/comment`,
        method: 'GET',
        searchParams: {
          expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
          depth: parameters.depth,
          limit: parameters.limit,
          start: parameters.start,
          location: parameters.location,
          parentVersion: parameters.parentVersion,
        },
        schema: ContentCommentsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}
