import { requestPages, type PaginatedResponse } from '#/core/paginatedResponse';
import { AvailableSpaceRolesSchema, type AvailableSpaceRoles } from '../models/availableSpaceRoles';
import { SpaceRoleSchema, type SpaceRole } from '../models/spaceRole';
import { UpdateSpaceRoleResponseSchema, type UpdateSpaceRoleResponse } from '../models/updateSpaceRoleResponse';
import { DeleteSpaceRoleResponseSchema, type DeleteSpaceRoleResponse } from '../models/deleteSpaceRoleResponse';
import { SpaceRoleModeSchema, type SpaceRoleMode } from '../models/spaceRoleMode';
import { SpaceRoleAssignmentsGetSchema, type SpaceRoleAssignmentsGet } from '../models/spaceRoleAssignmentsGet';
import { SpaceRoleAssignmentsSetSchema, type SpaceRoleAssignmentsSet } from '../models/spaceRoleAssignmentsSet';
import type { GetAvailableSpaceRoles } from '../parameters/getAvailableSpaceRoles';
import type { CreateSpaceRole } from '../parameters/createSpaceRole';
import type { GetSpaceRolesById } from '../parameters/getSpaceRolesById';
import type { UpdateSpaceRole } from '../parameters/updateSpaceRole';
import type { DeleteSpaceRole } from '../parameters/deleteSpaceRole';
import type { GetSpaceRoleAssignments } from '../parameters/getSpaceRoleAssignments';
import type { SetSpaceRoleAssignments } from '../parameters/setSpaceRoleAssignments';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Retrieves the available space roles.
 *
 * Available on tenants with [Role-Based Access
 * Control](https://support.atlassian.com/confluence-cloud/docs/manage-user-roles/).
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site; if
 * requesting a certain space's roles, permission to view the space.
 */
export function getAvailableSpaceRoles(
  client: Client,
  parameters?: GetAvailableSpaceRoles,
  options?: RequestOptions,
): PaginatedResponse<AvailableSpaceRoles> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetAvailableSpaceRoles;

      const config: SendRequestOptions<AvailableSpaceRoles> = {
        url: '/wiki/api/v2/space-roles',
        method: 'GET',
        useLinkHeader: true,
        searchParams: {
          'space-id': parameters.spaceId,
          'role-type': parameters.roleType,
          'principal-id': parameters.principalId,
          'principal-type': parameters.principalType,
          cursor: parameters.cursor,
          limit: parameters.limit,
        },
        schema: AvailableSpaceRolesSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Create a space role.
 *
 * Available on tenants with [Role-Based Access
 * Control](https://support.atlassian.com/confluence-cloud/docs/manage-user-roles/).
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: User must be an organization or site admin.
 * Service accounts, Connect app users, and Forge app users are not authorized to access this resource.
 */
export async function createSpaceRole(
  client: Client,
  parameters: CreateSpaceRole,
  options?: RequestOptions,
): Promise<SpaceRole> {
  const config: SendRequestOptions<SpaceRole> = {
    url: '/wiki/api/v2/space-roles',
    method: 'POST',
    body: {
      name: parameters.name,
      description: parameters.description,
      spacePermissions: parameters.spacePermissions,
    },
    schema: SpaceRoleSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Retrieves the space role by ID.
 *
 * Available on tenants with [Role-Based Access
 * Control](https://support.atlassian.com/confluence-cloud/docs/manage-user-roles/).
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site.
 */
export async function getSpaceRolesById(
  client: Client,
  parameters: GetSpaceRolesById,
  options?: RequestOptions,
): Promise<SpaceRole> {
  const config: SendRequestOptions<SpaceRole> = {
    url: `/wiki/api/v2/space-roles/${parameters.id}`,
    method: 'GET',
    schema: SpaceRoleSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Update a space role.
 *
 * Available on tenants with [Role-Based Access
 * Control](https://support.atlassian.com/confluence-cloud/docs/manage-user-roles/).
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: User must be an organization or site admin.
 * Service accounts, Connect app users, and Forge app users are not authorized to access this resource.
 */
export async function updateSpaceRole(
  client: Client,
  parameters: UpdateSpaceRole,
  options?: RequestOptions,
): Promise<UpdateSpaceRoleResponse> {
  const config: SendRequestOptions<UpdateSpaceRoleResponse> = {
    url: `/wiki/api/v2/space-roles/${parameters.id}`,
    method: 'PUT',
    body: {
      name: parameters.name,
      description: parameters.description,
      spacePermissions: parameters.spacePermissions,
      anonymousReassignmentRoleId: parameters.anonymousReassignmentRoleId,
      guestReassignmentRoleId: parameters.guestReassignmentRoleId,
    },
    schema: UpdateSpaceRoleResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Delete a space role
 *
 * Available on tenants with [Role-Based Access
 * Control](https://support.atlassian.com/confluence-cloud/docs/manage-user-roles/).
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: User must be an organization or site admin.
 * Service accounts, Connect app users, and Forge app users are not authorized to access this resource.
 */
export async function deleteSpaceRole(
  client: Client,
  parameters: DeleteSpaceRole,
  options?: RequestOptions,
): Promise<DeleteSpaceRoleResponse> {
  const config: SendRequestOptions<DeleteSpaceRoleResponse> = {
    url: `/wiki/api/v2/space-roles/${parameters.id}`,
    method: 'DELETE',
    schema: DeleteSpaceRoleResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Retrieves the space role mode.
 *
 * Available on tenants with [Role-Based Access
 * Control](https://support.atlassian.com/confluence-cloud/docs/manage-user-roles/).
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can
 * use' global permission).
 */
export async function getSpaceRoleMode(client: Client, options?: RequestOptions): Promise<SpaceRoleMode> {
  const config: SendRequestOptions<SpaceRoleMode> = {
    url: '/wiki/api/v2/space-role-mode',
    method: 'GET',
    schema: SpaceRoleModeSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Retrieves the space role assignments.
 *
 * Available on tenants with [Role-Based Access
 * Control](https://support.atlassian.com/confluence-cloud/docs/manage-user-roles/).
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the space.
 */
export function getSpaceRoleAssignments(
  client: Client,
  parameters: GetSpaceRoleAssignments,
  options?: RequestOptions,
): PaginatedResponse<SpaceRoleAssignmentsGet> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetSpaceRoleAssignments;

      const config: SendRequestOptions<SpaceRoleAssignmentsGet> = {
        url: `/wiki/api/v2/spaces/${parameters.id}/role-assignments`,
        method: 'GET',
        useLinkHeader: true,
        searchParams: {
          'role-id': parameters.roleId,
          'role-type': parameters.roleType,
          'principal-id': parameters.principalId,
          'principal-type': parameters.principalType,
          cursor: parameters.cursor,
          limit: parameters.limit,
        },
        schema: SpaceRoleAssignmentsGetSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Sets space role assignments as specified in the payload. For each entry, if `roleId` is provided the principal is
 * assigned to that role. If `roleId` is omitted, the role assignment for that principal is removed, if it exists.
 *
 * Available on tenants with [Role-Based Access
 * Control](https://support.atlassian.com/confluence-cloud/docs/manage-user-roles/).
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to manage roles in the space.
 */
export async function setSpaceRoleAssignments(
  client: Client,
  parameters: SetSpaceRoleAssignments,
  options?: RequestOptions,
): Promise<SpaceRoleAssignmentsSet> {
  const config: SendRequestOptions<SpaceRoleAssignmentsSet> = {
    url: `/wiki/api/v2/spaces/${parameters.id}/role-assignments`,
    method: 'POST',
    body: parameters.body,
    schema: SpaceRoleAssignmentsSetSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}
