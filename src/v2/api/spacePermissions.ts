import { requestPages, type PaginatedResponse } from '#/core/paginatedResponse';
import {
  SpacePermissionsAssignmentsSchema,
  type SpacePermissionsAssignments,
} from '../models/spacePermissionsAssignments';
import { AvailableSpacePermissionsSchema, type AvailableSpacePermissions } from '../models/availableSpacePermissions';
import type { GetSpacePermissionsAssignments } from '../parameters/getSpacePermissionsAssignments';
import type { GetAvailableSpacePermissions } from '../parameters/getAvailableSpacePermissions';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Returns space permission assignments for a specific space.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the space.
 */
export function getSpacePermissionsAssignments(
  client: Client,
  parameters: GetSpacePermissionsAssignments,
  options?: RequestOptions,
): PaginatedResponse<SpacePermissionsAssignments> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetSpacePermissionsAssignments;

      const config: SendRequestOptions<SpacePermissionsAssignments> = {
        url: `/wiki/api/v2/spaces/${parameters.id}/permissions`,
        method: 'GET',
        useLinkHeader: true,
        searchParams: {
          cursor: parameters.cursor,
          limit: parameters.limit,
        },
        schema: SpacePermissionsAssignmentsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Retrieves the available space permissions.
 *
 * Available on tenants with [Role-Based Access
 * Control](https://support.atlassian.com/confluence-cloud/docs/manage-user-roles/).
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site.
 */
export function getAvailableSpacePermissions(
  client: Client,
  parameters?: GetAvailableSpacePermissions,
  options?: RequestOptions,
): PaginatedResponse<AvailableSpacePermissions> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetAvailableSpacePermissions;

      const config: SendRequestOptions<AvailableSpacePermissions> = {
        url: '/wiki/api/v2/space-permissions',
        method: 'GET',
        useLinkHeader: true,
        searchParams: {
          cursor: parameters.cursor,
          limit: parameters.limit,
        },
        schema: AvailableSpacePermissionsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}
