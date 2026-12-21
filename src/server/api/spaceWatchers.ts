import { requestPages, type PaginatedResponse } from '#/core/paginatedResponse';
import { SpaceWatchersSchema, type SpaceWatchers } from '../models/spaceWatchers';
import type { GetSpaceWatchers } from '../parameters/getSpaceWatchers';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Returns a paginated list of users watching the given Space identified by spaceKey. Only a Confluence Administrator or
 * Space Administrator can perform this action.
 */
export function getSpaceWatchers(
  client: Client,
  parameters: GetSpaceWatchers,
  options?: RequestOptions,
): PaginatedResponse<SpaceWatchers> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetSpaceWatchers;

      const config: SendRequestOptions<SpaceWatchers> = {
        url: `/rest/api/space/${encodeURIComponent(parameters.spaceKey)}/watchers`,
        method: 'GET',
        searchParams: {
          limit: parameters.limit,
          start: parameters.start,
        },
        schema: SpaceWatchersSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}
