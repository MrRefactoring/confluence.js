import { requestPages, type PaginatedResponse } from '#/core/paginatedResponse';
import { ClusterNodeStatusesSchema, type ClusterNodeStatuses } from '../models/clusterNodeStatuses';
import type { GetClusterNodeStatuses } from '../parameters/getClusterNodeStatuses';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Returns a paginated list of information about each node in a cluster. Example request URI(s):
 *
 * - `https://example.com/confluence/rest/api/cluster/nodes`
 * - `https://example.com/confluence/rest/api/cluster/nodes?start=0&limit=10`
 */
export function getClusterNodeStatuses(
  client: Client,
  parameters?: GetClusterNodeStatuses,
  options?: RequestOptions,
): PaginatedResponse<ClusterNodeStatuses> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetClusterNodeStatuses;

      const config: SendRequestOptions<ClusterNodeStatuses> = {
        url: '/rest/api/cluster/nodes',
        method: 'GET',
        searchParams: {
          limit: parameters.limit,
          start: parameters.start,
        },
        schema: ClusterNodeStatusesSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}
