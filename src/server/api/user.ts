import { requestPages, type PaginatedResponse } from '#/core/paginatedResponse';
import { PersonSchema, type Person } from '../models/person';
import { UserGroupsSchema, type UserGroups } from '../models/userGroups';
import { UsersSchema, type Users } from '../models/users';
import type { ChangeCurrentUserPassword } from '../parameters/changeCurrentUserPassword';
import type { GetAnonymousUser } from '../parameters/getAnonymousUser';
import type { GetCurrentUser } from '../parameters/getCurrentUser';
import type { UpdateCurrentUser } from '../parameters/updateCurrentUser';
import type { GetUserGroups } from '../parameters/getUserGroups';
import type { GetUser } from '../parameters/getUser';
import type { GetUsers } from '../parameters/getUsers';
import type { UpdateUserSettings } from '../parameters/updateUserSettings';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Change the password for the current user.
 *
 * Validation Rules:
 *
 * - New password supplied cannot be null or blank
 *
 * Example request URI(s):
 *
 * `http://example.com/confluence/rest/api/user/current/password`
 */
export async function changeCurrentUserPassword(
  client: Client,
  parameters: ChangeCurrentUserPassword,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: '/rest/api/user/current/password',
    method: 'POST',
    body: {
      oldPassword: parameters.oldPassword,
      newPassword: parameters.newPassword,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Get information about how anonymous is represented in Confluence. Example request URI(s):
 *
 * `http://example.com/confluence/rest/api/user/anonymous`
 */
export async function getAnonymousUser(
  client: Client,
  parameters?: GetAnonymousUser,
  options?: RequestOptions,
): Promise<Person> {
  const config: SendRequestOptions<Person> = {
    url: '/rest/api/user/anonymous',
    method: 'GET',
    searchParams: {
      expand: Array.isArray(parameters?.expand) ? parameters.expand.join(',') : parameters?.expand,
    },
    schema: PersonSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Get information about the current logged in user. Example request URI(s):
 *
 * `http://example.com/confluence/rest/api/user/current`
 */
export async function getCurrentUser(
  client: Client,
  parameters?: GetCurrentUser,
  options?: RequestOptions,
): Promise<Person> {
  const config: SendRequestOptions<Person> = {
    url: '/rest/api/user/current',
    method: 'GET',
    searchParams: {
      expand: Array.isArray(parameters?.expand) ? parameters.expand.join(',') : parameters?.expand,
    },
    schema: PersonSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Change the current user's details.
 *
 * Validation Rules:
 *
 * - Full name cannot be blank, containing <> characters or be reserved by Confluence.
 * - Email must be a valid email address.
 * - Current password must be supplied for changing email address.
 *
 * Example PUT request URI(s): `http://example.com/confluence/rest/api/user/current`
 */
export async function updateCurrentUser(
  client: Client,
  parameters: UpdateCurrentUser,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: '/rest/api/user/current',
    method: 'PUT',
    body: {
      fullName: parameters.fullName,
      email: parameters.email,
      currentPassword: parameters.currentPassword,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Get a paginated collection of groups that the given user is a member of. Example request URI(s):
 *
 * `http://example.com/confluence/rest/api/user/memberof?username=jblogs`
 * `http://example.com/confluence/rest/api/user/memberof?key=402880824ff933a4014ff9345d7c0002`
 */
export function getUserGroups(
  client: Client,
  parameters?: GetUserGroups,
  options?: RequestOptions,
): PaginatedResponse<UserGroups> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetUserGroups;

      const config: SendRequestOptions<UserGroups> = {
        url: '/rest/api/user/memberof',
        method: 'GET',
        searchParams: {
          expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
          limit: parameters.limit,
          start: parameters.start,
          key: parameters.key,
          username: parameters.username,
        },
        schema: UserGroupsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Get information about a user identified by either user key or username. Example request URI(s):
 *
 * `http://example.com/confluence/rest/api/user?username=jblogs`
 * `http://example.com/confluence/rest/api/user?key=402880824ff933a4014ff9345d7c0002`
 */
export async function getUser(client: Client, parameters?: GetUser, options?: RequestOptions): Promise<Person> {
  const config: SendRequestOptions<Person> = {
    url: '/rest/api/user',
    method: 'GET',
    searchParams: {
      expand: Array.isArray(parameters?.expand) ? parameters.expand.join(',') : parameters?.expand,
      key: parameters?.key,
      username: parameters?.username,
    },
    schema: PersonSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Gets a paginated collection of all registered users, including but not limited to:
 *
 * - Disabled users
 * - Enabled users
 * - Enabled users which count towards the license count on the site
 * - Enabled users which do not count towards the license count on the site
 * - Enabled users which have "can use" global permissions
 * - Enabled users which do not have "can use" global permissions
 *
 * Example request URI(s):
 *
 * `http://example.com/confluence/rest/api/user/list` `http://example.com/confluence/rest/api/user/list?start=0`
 * `http://example.com/confluence/rest/api/user/list?start=0&limit=100`
 * `http://example.com/confluence/rest/api/user/list?start=0&limit=100&expand=status`
 */
export function getUsers(client: Client, parameters?: GetUsers, options?: RequestOptions): PaginatedResponse<Users> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetUsers;

      const config: SendRequestOptions<Users> = {
        url: '/rest/api/user/list',
        method: 'GET',
        searchParams: {
          expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
          limit: parameters.limit,
          start: parameters.start,
        },
        schema: UsersSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Update the specified user's settings including their prefered language setting.
 *
 * Values:
 *
 * - Username cannot be blank.
 * - The user's locale preference can be removed by setting it to "None".
 *
 * Example PUT request URI(s): `http://example.com/confluence/rest/api/user/settings`
 */
export async function updateUserSettings(
  client: Client,
  parameters: UpdateUserSettings,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: '/rest/api/user/settings',
    method: 'PUT',
    body: {
      username: parameters.username,
      locale: parameters.locale,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}
