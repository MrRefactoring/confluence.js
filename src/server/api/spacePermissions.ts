import { SpacePermissionSchema, type SpacePermission } from '../models/spacePermission';
import type { GetAllSpacePermissions } from '../parameters/getAllSpacePermissions';
import type { SetSpacePermissions } from '../parameters/setSpacePermissions';
import type { GetSpacePermissionsGrantedToAnonymousUsers } from '../parameters/getSpacePermissionsGrantedToAnonymousUsers';
import type { GetSpacePermissionsGrantedToGroup } from '../parameters/getSpacePermissionsGrantedToGroup';
import type { GetSpacePermissionsGrantedToUser } from '../parameters/getSpacePermissionsGrantedToUser';
import type { GrantSpacePermissionsToAnonymousUsers } from '../parameters/grantSpacePermissionsToAnonymousUsers';
import type { GrantSpacePermissionsToGroup } from '../parameters/grantSpacePermissionsToGroup';
import type { GrantSpacePermissionsToUser } from '../parameters/grantSpacePermissionsToUser';
import type { RevokePermissionsFromAnonymousUser } from '../parameters/revokePermissionsFromAnonymousUser';
import type { RevokeSpacePermissionsFromGroup } from '../parameters/revokeSpacePermissionsFromGroup';
import type { RevokeSpacePermissionsFromUser } from '../parameters/revokeSpacePermissionsFromUser';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';
import { z } from 'zod';

/**
 * Returns list of permissions granted to users and groups in the particular space.
 *
 * Example request URI's: `https://example.com/confluence/rest/api/space/TESTSPACE/permissions`
 */
export async function getAllSpacePermissions(
  client: Client,
  parameters: GetAllSpacePermissions,
  options?: RequestOptions,
): Promise<SpacePermission[]> {
  const config: SendRequestOptions<SpacePermission[]> = {
    url: `/rest/api/space/${encodeURIComponent(parameters.spaceKey)}/permissions`,
    method: 'GET',
    schema: z.array(SpacePermissionSchema),
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Sets permissions to multiple users/groups in the given space. Request should contain all permissions that
 * user/group/anonymous user will have in a given space. If permission is absent in the request, but was granted before,
 * it will be revoked. If empty list of permissions passed to user/group/anonymous user, then all their existing
 * permissions will be revoked. If user/group/anonymous user not mentioned in the request, their permissions will not be
 * revoked.
 *
 * Maximum 40 different users/groups/anonymous user could be passed in the request.
 *
 * See <a href="https://confluence.atlassian.com/display/DOC/Space+Permissions+Overview">Space Permissions
 * documentation</a> for additional information about supported permissions.
 *
 * Example request URI's: `https://example.com/confluence/rest/api/space/TESTSPACE/permissions`
 */
export async function setSpacePermissions(
  client: Client,
  parameters: SetSpacePermissions,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/space/${encodeURIComponent(parameters.spaceKey)}/permissions`,
    method: 'POST',
    body: parameters.body,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns list of permissions granted to anonymous user in the particular space.
 *
 * Example request URI's: `https://example.com/confluence/rest/api/space/TESTSPACE/permissions/anonymous`
 */
export async function getSpacePermissionsGrantedToAnonymousUsers(
  client: Client,
  parameters: GetSpacePermissionsGrantedToAnonymousUsers,
  options?: RequestOptions,
): Promise<SpacePermission[]> {
  const config: SendRequestOptions<SpacePermission[]> = {
    url: `/rest/api/space/${encodeURIComponent(parameters.spaceKey)}/permissions/anonymous`,
    method: 'GET',
    schema: z.array(SpacePermissionSchema),
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns list of permissions granted to a group in the particular space.
 *
 * Example request URI's: `https://example.com/confluence/rest/api/space/TESTSPACE/permissions/group/test-group-name`
 */
export async function getSpacePermissionsGrantedToGroup(
  client: Client,
  parameters: GetSpacePermissionsGrantedToGroup,
  options?: RequestOptions,
): Promise<SpacePermission[]> {
  const config: SendRequestOptions<SpacePermission[]> = {
    url: `/rest/api/space/${encodeURIComponent(parameters.spaceKey)}/permissions/group/${encodeURIComponent(parameters.groupName)}`,
    method: 'GET',
    schema: z.array(SpacePermissionSchema),
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns list of permissions granted to user in the particular space.
 *
 * Example request URI's:
 * `https://example.com/confluence/rest/api/space/TESTSPACE/permissions/user/4028ae289154667d0191546bd5840000`
 */
export async function getSpacePermissionsGrantedToUser(
  client: Client,
  parameters: GetSpacePermissionsGrantedToUser,
  options?: RequestOptions,
): Promise<SpacePermission[]> {
  const config: SendRequestOptions<SpacePermission[]> = {
    url: `/rest/api/space/${encodeURIComponent(parameters.spaceKey)}/permissions/user/${encodeURIComponent(parameters.userKey)}`,
    method: 'GET',
    schema: z.array(SpacePermissionSchema),
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Grant permissions to anonymous user in the given space. Operation doesn't override existing permissions, will only
 * add those one that weren't granted before. Multiple permissions could be passed in one request. Supported targetType
 * and operationKey pairs:
 *
 * - Space read
 * - Space administer
 * - Space export
 * - Space restrict
 * - Space delete_own
 * - Space delete_mail
 * - Page create
 * - Page delete
 * - Blogpost create
 * - Blogpost delete
 * - Comment create
 * - Comment delete
 * - Attachment create
 * - Attachment delete
 *
 * See <a href="https://confluence.atlassian.com/display/DOC/Space+Permissions+Overview">Space Permissions
 * documentation</a> for additional information about supported permissions.
 *
 * Example request URI's: `https://example.com/confluence/rest/api/space/TESTSPACE/permissions/anonymous/grant`
 */
export async function grantSpacePermissionsToAnonymousUsers(
  client: Client,
  parameters: GrantSpacePermissionsToAnonymousUsers,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/space/${encodeURIComponent(parameters.spaceKey)}/permissions/anonymous/grant`,
    method: 'PUT',
    body: parameters.body,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Grant permissions to a group in the given space. Operation doesn't override existing permissions, will only add those
 * one that weren't granted before. Multiple permissions could be passed in one request. Supported targetType and
 * operationKey pairs:
 *
 * - Space read
 * - Space administer
 * - Space export
 * - Space restrict
 * - Space delete_own
 * - Space delete_mail
 * - Page create
 * - Page delete
 * - Blogpost create
 * - Blogpost delete
 * - Comment create
 * - Comment delete
 * - Attachment create
 * - Attachment delete
 *
 * See <a href="https://confluence.atlassian.com/display/DOC/Space+Permissions+Overview">Space Permissions
 * documentation</a> for additional information about supported permissions.
 *
 * Example request URI's:
 * `https://example.com/confluence/rest/api/space/TESTSPACE/permissions/group/test-group-name/grant`
 */
export async function grantSpacePermissionsToGroup(
  client: Client,
  parameters: GrantSpacePermissionsToGroup,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/space/${encodeURIComponent(parameters.spaceKey)}/permissions/group/${encodeURIComponent(parameters.groupName)}/grant`,
    method: 'PUT',
    body: parameters.body,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Grant permissions to a user in the given space. Operation doesn't override existing permissions, will only add those
 * one that weren't granted before. Multiple permissions could be passed in one request. Supported targetType and
 * operationKey pairs:
 *
 * - Space read
 * - Space administer
 * - Space export
 * - Space restrict
 * - Space delete_own
 * - Space delete_mail
 * - Page create
 * - Page delete
 * - Blogpost create
 * - Blogpost delete
 * - Comment create
 * - Comment delete
 * - Attachment create
 * - Attachment delete
 *
 * See <a href="https://confluence.atlassian.com/display/DOC/Space+Permissions+Overview">Space Permissions
 * documentation</a> for additional information about supported permissions.
 *
 * Example request URI's:
 * `https://example.com/confluence/rest/api/space/TESTSPACE/permissions/user/4028ae289154667d0191546bd5840000/grant`
 */
export async function grantSpacePermissionsToUser(
  client: Client,
  parameters: GrantSpacePermissionsToUser,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/space/${encodeURIComponent(parameters.spaceKey)}/permissions/user/${encodeURIComponent(parameters.userKey)}/grant`,
    method: 'PUT',
    body: parameters.body,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Revoke permissions from anonymous user in the given space. If anonymous user doesn't have permissions that we are
 * trying to revoke, those permissions will be silently skipped. Multiple permissions could be passed in one request.
 * Supported targetType and operationKey pairs:
 *
 * - Space read
 * - Space administer
 * - Space export
 * - Space restrict
 * - Space delete_own
 * - Space delete_mail
 * - Page create
 * - Page delete
 * - Blogpost create
 * - Blogpost delete
 * - Comment create
 * - Comment delete
 * - Attachment create
 * - Attachment delete
 *
 * See <a href="https://confluence.atlassian.com/display/DOC/Space+Permissions+Overview">Space Permissions
 * documentation</a> for additional information about supported permissions.
 *
 * Example request URI's: `https://example.com/confluence/rest/api/space/TESTSPACE/permissions/anonymous/revoke`
 */
export async function revokePermissionsFromAnonymousUser(
  client: Client,
  parameters: RevokePermissionsFromAnonymousUser,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/space/${encodeURIComponent(parameters.spaceKey)}/permissions/anonymous/revoke`,
    method: 'PUT',
    body: parameters.body,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Revoke permissions from a group in the given space. If group doesn't have permissions that we are trying to revoke,
 * those permissions will be silently skipped. Multiple permissions could be passed in one request. Supported targetType
 * and operationKey pairs:
 *
 * - Space read
 * - Space administer
 * - Space export
 * - Space restrict
 * - Space delete_own
 * - Space delete_mail
 * - Page create
 * - Page delete
 * - Blogpost create
 * - Blogpost delete
 * - Comment create
 * - Comment delete
 * - Attachment create
 * - Attachment delete
 *
 * See <a href="https://confluence.atlassian.com/display/DOC/Space+Permissions+Overview">Space Permissions
 * documentation</a> for additional information about supported permissions.
 *
 * Example request URI's:
 * `https://example.com/confluence/rest/api/space/TESTSPACE/permissions/group/test-group-name/revoke`
 */
export async function revokeSpacePermissionsFromGroup(
  client: Client,
  parameters: RevokeSpacePermissionsFromGroup,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/space/${encodeURIComponent(parameters.spaceKey)}/permissions/group/${encodeURIComponent(parameters.groupName)}/revoke`,
    method: 'PUT',
    body: parameters.body,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Revoke permissions from a user in the given space. If user doesn't have permissions that we are trying to revoke,
 * those permissions will be silently skipped. Multiple permissions could be passed in one request. Supported targetType
 * and operationKey pairs:
 *
 * - Space read
 * - Space administer
 * - Space export
 * - Space restrict
 * - Space delete_own
 * - Space delete_mail
 * - Page create
 * - Page delete
 * - Blogpost create
 * - Blogpost delete
 * - Comment create
 * - Comment delete
 * - Attachment create
 * - Attachment delete
 *
 * See <a href="https://confluence.atlassian.com/display/DOC/Space+Permissions+Overview">Space Permissions
 * documentation</a> for additional information about supported permissions.
 *
 * Example request URI's:
 * `https://example.com/confluence/rest/api/space/TESTSPACE/permissions/user/4028ae289154667d0191546bd5840000/revoke`
 */
export async function revokeSpacePermissionsFromUser(
  client: Client,
  parameters: RevokeSpacePermissionsFromUser,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/space/${encodeURIComponent(parameters.spaceKey)}/permissions/user/${encodeURIComponent(parameters.userKey)}/revoke`,
    method: 'PUT',
    body: parameters.body,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}
