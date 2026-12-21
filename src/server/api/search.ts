import { requestPages, type PaginatedResponse } from '#/core/paginatedResponse';
import { stringify } from '#/cql';
import { ByCQLSchema, type ByCQL } from '../models/byCQL';
import type { SearchByCQL } from '../parameters/searchByCQL';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Search for entities in Confluence using the [Confluence Query Language
 * (CQL)](https://developer.atlassian.com/confdev/confluence-rest-api/advanced-searching-using-cql). For example:
 *
 * Example request URI(s):
 *
 * - `http://localhost:8080/confluence/rest/api/search?cql=creator=currentUser()&type%20in%20(space,page,user)&cqlcontext={"spaceKey":"TST",
 *   "contentId":"55"}`
 * - `http://localhost:8080/confluence/rest/api/search?cql=siteSearch~'example'%20AND%20label=docs&expand=content.space,space.homepage&limit=10`
 */
export function searchByCQL(
  client: Client,
  parameters?: SearchByCQL,
  options?: RequestOptions,
): PaginatedResponse<ByCQL> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as SearchByCQL;

      const config: SendRequestOptions<ByCQL> = {
        url: '/rest/api/search',
        method: 'GET',
        searchParams: {
          cqlcontext: parameters.cqlcontext,
          expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
          includeArchivedSpaces: parameters.includeArchivedSpaces,
          limit: parameters.limit,
          start: parameters.start,
          excerpt: parameters.excerpt,
          cql: parameters.cql === undefined ? undefined : stringify(parameters.cql),
        },
        schema: ByCQLSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}
