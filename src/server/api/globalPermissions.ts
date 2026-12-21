import { GlobalPermissionSchema, type GlobalPermission } from '../models/globalPermission';
import type { SetPermissions } from '../parameters/setPermissions';
import type { GetPermissionsGrantedToGroup } from '../parameters/getPermissionsGrantedToGroup';
import type { GetPermissionsGrantedToUser } from '../parameters/getPermissionsGrantedToUser';
import type { GrantPermissionsToAnonymousUsers } from '../parameters/grantPermissionsToAnonymousUsers';
import type { GrantPermissionsToGroup } from '../parameters/grantPermissionsToGroup';
import type { GrantPermissionsToUnlicensedUsers } from '../parameters/grantPermissionsToUnlicensedUsers';
import type { GrantPermissionsToUser } from '../parameters/grantPermissionsToUser';
import type { RevokePermissionsFromAnonymousUsers } from '../parameters/revokePermissionsFromAnonymousUsers';
import type { RevokePermissionsFromGroup } from '../parameters/revokePermissionsFromGroup';
import type { RevokePermissionsFromUnlicensedUsers } from '../parameters/revokePermissionsFromUnlicensedUsers';
import type { RevokePermissionsFromUser } from '../parameters/revokePermissionsFromUser';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';
import { z } from 'zod';

/**
 * Returns list of permissions granted to users and groups.
 *
 * Example request URI's:
 *
 *     `https://example.com/confluence/rest/api/permissions`;
 */
export async function getAllGlobalPermissions(client: Client, options?: RequestOptions): Promise<GlobalPermission[]> {
  const config: SendRequestOptions<GlobalPermission[]> = {
    url: '/rest/api/permissions',
    method: 'GET',
    schema: z.array(GlobalPermissionSchema),
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Sets global permissions to multiple users/groups.
 *
 * Request should contain all permissions that users/groups will have.
 *
 * If permission is absent in the request, but was granted before, it will be revoked.
 *
 * If empty list of permissions passed to users/groups, then all their existing permissions will be revoked.
 *
 * If users/groups not mentioned in the request, their permissions will not be revoked.
 *
 * Maximum 40 different users/groups could be passed in the request by default .
 *
 * Multiple permissions could be passed in one request. Supported targetType and operationKey pairs:
 *
 * - Application use
 * - Application administer
 * - System administer
 * - Personal_space create
 * - Space create
 *
 * See <a href="https://confluence.atlassian.com/display/DOC/Global+Permissions+Overview">Global Permissions
 * documentation</a> for additional information about supported permissions.
 *
 * Example request URI's: `https://example.com/confluence/rest/api/permissions`
 */
export async function setPermissions(
  client: Client,
  parameters: SetPermissions,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: '/rest/api/permissions',
    method: 'PUT',
    body: parameters.body,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns list of permissions granted to anonymous user.
 *
 * Example request URI's:
 *
 *     `https://example.com/confluence/rest/api/permissions/anonymous`;
 */
export async function getPermissionsGrantedToAnonymousUsers(
  client: Client,
  options?: RequestOptions,
): Promise<GlobalPermission[]> {
  const config: SendRequestOptions<GlobalPermission[]> = {
    url: '/rest/api/permissions/anonymous',
    method: 'GET',
    schema: z.array(GlobalPermissionSchema),
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns list of permissions granted to group.
 *
 * Example request URI's:
 *
 *     `https://example.com/confluence/rest/api/permissions/group/{groupName}}`;
 */
export async function getPermissionsGrantedToGroup(
  client: Client,
  parameters: GetPermissionsGrantedToGroup,
  options?: RequestOptions,
): Promise<GlobalPermission[]> {
  const config: SendRequestOptions<GlobalPermission[]> = {
    url: `/rest/api/permissions/group/${encodeURIComponent(parameters.groupName)}`,
    method: 'GET',
    schema: z.array(GlobalPermissionSchema),
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns list of permissions granted to unlicensed users.
 *
 * Example request URI's:
 *
 *     `https://example.com/confluence/rest/api/permissions/unlicensed`;
 */
export async function getPermissionsGrantedToUnlicensedUsers(
  client: Client,
  options?: RequestOptions,
): Promise<GlobalPermission[]> {
  const config: SendRequestOptions<GlobalPermission[]> = {
    url: '/rest/api/permissions/unlicensed',
    method: 'GET',
    schema: z.array(GlobalPermissionSchema),
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns list of permissions granted to user.
 *
 * Example request URI's:
 *
 *        with userKey: `https://example.com/confluence/rest/api/permissions/user/{userKey}`
 *
 *        with username: `https://example.com/confluence/rest/api/permissions/user/{username}`
 */
export async function getPermissionsGrantedToUser(
  client: Client,
  parameters: GetPermissionsGrantedToUser,
  options?: RequestOptions,
): Promise<GlobalPermission[]> {
  const config: SendRequestOptions<GlobalPermission[]> = {
    url: `/rest/api/permissions/user/${encodeURIComponent(parameters.user)}`,
    method: 'GET',
    schema: z.array(GlobalPermissionSchema),
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Grant global permissions to anonymous users.
 *
 * Operation doesn't override existing permissions, will only add those one that weren't granted before.
 *
 * Multiple permissions could be passed in one request. Supported targetType and operationKey pairs:
 *
 * - Application use
 * - Read user
 *
 * Example request URI's:
 *
 *     `https://example.com/confluence/rest/api/permissions/anonymous/grant`;
 */
export async function grantPermissionsToAnonymousUsers(
  client: Client,
  parameters: GrantPermissionsToAnonymousUsers,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: '/rest/api/permissions/anonymous/grant',
    method: 'PUT',
    body: parameters.body,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Grant global permissions to a group.
 *
 * Operation doesn't override existing permissions, will only add those one that weren't granted before.
 *
 * Multiple permissions could be passed in one request. Supported targetType and operationKey pairs:
 *
 * - Application use
 * - Application administer
 * - System administer
 * - Personal_space create
 * - Space create
 *
 * See <a href="https://confluence.atlassian.com/display/DOC/Global+Permissions+Overview">Global Permissions
 * documentation</a> for additional information about supported permissions.
 *
 * Example request URI's:
 *
 * `https://example.com/confluence/rest/api/permissions/group/test-group-name/grant`
 */
export async function grantPermissionsToGroup(
  client: Client,
  parameters: GrantPermissionsToGroup,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/permissions/group/${encodeURIComponent(parameters.groupName)}/grant`,
    method: 'PUT',
    body: parameters.body,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Grant global permissions to unlicensed users.
 *
 * Operation doesn't override existing permissions, will only add those one that weren't granted before.
 *
 * Multiple permissions could be passed in one request. Supported targetType and operationKey pairs:
 *
 * - Application use_unlicensed
 * - Read user
 *
 * Example request URI's:
 *
 *     `https://example.com/confluence/rest/api/permissions/unlicensed/grant`;
 */
export async function grantPermissionsToUnlicensedUsers(
  client: Client,
  parameters: GrantPermissionsToUnlicensedUsers,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: '/rest/api/permissions/unlicensed/grant',
    method: 'PUT',
    body: parameters.body,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Grant global permissions to a user.
 *
 * Operation doesn't override existing permissions, will only add those one that weren't granted before.
 *
 * Multiple permissions could be passed in one request. Supported targetType and operationKey pairs:
 *
 * - Application use
 * - Application administer
 * - System administer
 * - Personal_space create
 * - Space create
 *
 * Example request URI's:
 *
 * With userKey: `https://example.com/confluence/rest/api/permissions/user/{userKey}/grant`
 *
 * With username: `https://example.com/confluence/rest/api/permissions/user/{username}/grant`
 */
export async function grantPermissionsToUser(
  client: Client,
  parameters: GrantPermissionsToUser,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/permissions/user/${encodeURIComponent(parameters.user)}/grant`,
    method: 'PUT',
    body: parameters.body,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Revoke global permissions from anonymous users.
 *
 * When 'application use' is revoked, all granted permissions will be removed from anonymous users.
 *
 * Multiple permissions could be passed in one request. Supported targetType and operationKey pairs:
 *
 * - Application use
 * - Read user
 *
 * Example request URI's:
 *
 *     `https://example.com/confluence/rest/api/permissions/anonymous/revoke`;
 */
export async function revokePermissionsFromAnonymousUsers(
  client: Client,
  parameters: RevokePermissionsFromAnonymousUsers,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: '/rest/api/permissions/anonymous/revoke',
    method: 'PUT',
    body: parameters.body,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Revoke global permissions from a group.
 *
 * When 'application use' is revoked, all granted permissions will be removed from target group.
 *
 * Multiple permissions could be passed in one request. Supported targetType and operationKey pairs:
 *
 * - Application use
 * - Application administer
 * - System administer
 * - Personal_space create
 * - Space create
 *
 * See <a href="https://confluence.atlassian.com/display/DOC/Global+Permissions+Overview">Global Permissions
 * documentation</a> for additional information about supported permissions.
 *
 * Example request URI's:
 *
 * `https://example.com/confluence/rest/api/permissions/group/test-group-name/revoke`
 */
export async function revokePermissionsFromGroup(
  client: Client,
  parameters: RevokePermissionsFromGroup,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/permissions/group/${encodeURIComponent(parameters.groupName)}/revoke`,
    method: 'PUT',
    body: parameters.body,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Revoke global permissions from unlicensed users.
 *
 * When 'application use_unlicensed' is revoked, all granted permissions will be removed from unlicensed users.
 *
 * Multiple permissions could be passed in one request. Supported targetType and operationKey pairs:
 *
 * - Application use_unlicensed
 * - Read user
 *
 * Example request URI's:
 *
 *     `https://example.com/confluence/rest/api/permissions/unlicensed/revoke`;
 */
export async function revokePermissionsFromUnlicensedUsers(
  client: Client,
  parameters: RevokePermissionsFromUnlicensedUsers,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: '/rest/api/permissions/unlicensed/revoke',
    method: 'PUT',
    body: parameters.body,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Revoke global permissions from a user.
 *
 * When 'application use' is revoked, all granted permissions will be removed from target user.
 *
 * Multiple permissions could be passed in one request. Supported targetType and operationKey pairs:
 *
 * - Application use
 * - Application administer
 * - System administer
 * - Personal_space create
 * - Space create
 *
 * See <a href="https://confluence.atlassian.com/display/DOC/Global+Permissions+Overview">Global Permissions
 * documentation</a> for additional information about supported permissions.
 *
 * Example request URI's:
 *
 * With userKey: `https://example.com/confluence/rest/api/permissions/user/{userKey}/revoke`
 *
 * With username: `https://example.com/confluence/rest/api/permissions/user/{username}/revoke`
 */
export async function revokePermissionsFromUser(
  client: Client,
  parameters: RevokePermissionsFromUser,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/permissions/user/${encodeURIComponent(parameters.user)}/revoke`,
    method: 'PUT',
    body: parameters.body,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}
