import { requestPages, type PaginatedResponse } from '#/core/paginatedResponse';
import { DescendantsSchema, type Descendants } from '../models/descendants';
import { DescendantsOfTypeSchema, type DescendantsOfType } from '../models/descendantsOfType';
import type { CountDescendantPages } from '../parameters/countDescendantPages';
import type { GetDescendants } from '../parameters/getDescendants';
import type { GetDescendantsOfType } from '../parameters/getDescendantsOfType';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Returns the count of descendant pages for a piece of Content. Only pages with 'current' status are counted. The
 * content itself is not included in the count.
 *
 * Example request URI(s):
 *
 * `http://example.com/confluence/rest/api/content/1234/descendant/page/count`
 */
export async function countDescendantPages(
  client: Client,
  parameters: CountDescendantPages,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/content/${encodeURIComponent(parameters.id)}/descendant/page/count`,
    method: 'GET',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns a map of the descendants of a piece of Content. Content can have multiple types of descendants - for example
 * a Page can have descendants that are also Pages, but it can also have Comments and Attachments.
 *
 * The ContentType(s) of the descendants returned is specified by the `expand` query parameter in the request - this
 * parameter can include expands for multiple descendant types. If no types are included in the expand parameter, the
 * map returned will just list the descendant types that are available to be expanded for the Content referenced by the
 * `id` path parameter.
 *
 * Currently the only supported descendants are comment descendants of non-comment Content.
 *
 * Example request URI(s):
 *
 * `http://example.com/confluence/rest/api/content/1234/descendant`
 *
 * `http://example.com/confluence/rest/api/content/1234/descendant?expand=comment.body.VIEW`
 *
 * `http://example.com/confluence/rest/api/content/1234/descendant?expand=comment`
 */
export async function getDescendants(
  client: Client,
  parameters: GetDescendants,
  options?: RequestOptions,
): Promise<Descendants> {
  const config: SendRequestOptions<Descendants> = {
    url: `/rest/api/content/${encodeURIComponent(parameters.id)}/descendant`,
    method: 'GET',
    searchParams: {
      expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
    },
    schema: DescendantsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns the direct descendants of a piece of Content. The ContentType(s) of the descendants returned is specified by
 * the `type` path parameter in the request. Currently the only supported descendants are comment descendants of
 * non-comment Content.
 *
 * Example request URI(s):
 *
 * `http://example.com/confluence/rest/api/content/1234/descendant/comment`
 *
 * `http://example.com/confluence/rest/api/content/1234/descendant/comment?expand=body.VIEW`
 *
 * `http://example.com/confluence/rest/api/content/1234/descendant/comment?start=20&limit=10`
 */
export function getDescendantsOfType(
  client: Client,
  parameters: GetDescendantsOfType,
  options?: RequestOptions,
): PaginatedResponse<DescendantsOfType> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetDescendantsOfType;

      const config: SendRequestOptions<DescendantsOfType> = {
        url: `/rest/api/content/${encodeURIComponent(parameters.id)}/descendant/${encodeURIComponent(parameters.type)}`,
        method: 'GET',
        searchParams: {
          expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
          limit: parameters.limit,
          start: parameters.start,
        },
        schema: DescendantsOfTypeSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}
