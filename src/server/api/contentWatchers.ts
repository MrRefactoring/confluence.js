import { requestPages, type PaginatedResponse } from '#/core/paginatedResponse';
import { ContentWatchersSchema, type ContentWatchers } from '../models/contentWatchers';
import type { GetContentWatchers } from '../parameters/getContentWatchers';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Returns a paginated list of Users watching the given Content identified by contentId. Only a Confluence Administrator
 * or Space Administrator can perform this action.
 */
export function getContentWatchers(
  client: Client,
  parameters: GetContentWatchers,
  options?: RequestOptions,
): PaginatedResponse<ContentWatchers> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetContentWatchers;

      const config: SendRequestOptions<ContentWatchers> = {
        url: `/rest/api/content/${encodeURIComponent(parameters.contentId)}/watchers`,
        method: 'GET',
        searchParams: {
          limit: parameters.limit,
          start: parameters.start,
        },
        schema: ContentWatchersSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}
