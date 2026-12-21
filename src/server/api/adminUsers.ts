import { requestPages, type PaginatedResponse } from '#/core/paginatedResponse';
import { ActiveUsersSchema, type ActiveUsers } from '../models/activeUsers';
import type { GetActiveUsers } from '../parameters/getActiveUsers';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Gets a paginated collection of all active users (users which count into license usage). This will exclude users that
 * are:
 *
 * - Anonymous,
 * - Deactivated,
 * - Externally deleted,
 * - Shadowed
 * - Unlicensed
 *
 * This feature relies on search index and might not be accurate when site reindex is in progress.
 *
 * Depending on the type of the user the response can include the following fields:
 *
 * - `email`: The user's email address.
 * - `lastLogin`: The date and time of the user's last successful login. Required "lastLogin" expansion.
 * - `type`: The type of user (e.g., `known`, `anonymous`).
 * - `username`: The user's username.
 * - `userKey`: The unique key identifying the user.
 * - `displayName`: The user's full display name.
 *
 * Example request URI(s): `http://example.com/confluence/rest/api/admin/users/list/active`
 * `http://example.com/confluence/rest/api/admin/users/list/active?start=0`
 * `http://example.com/confluence/rest/api/admin/users/list/active?start=0&limit=100`
 * `http://example.com/confluence/rest/api/admin/users/list/active?start=0&limit=100&expand=status`
 */
export function getActiveUsers(
  client: Client,
  parameters?: GetActiveUsers,
  options?: RequestOptions,
): PaginatedResponse<ActiveUsers> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetActiveUsers;

      const config: SendRequestOptions<ActiveUsers> = {
        url: '/rest/api/admin/users/list/active',
        method: 'GET',
        searchParams: {
          expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
          limit: parameters.limit,
          start: parameters.start,
        },
        schema: ActiveUsersSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}
