import type { AddUserToGroup } from '../parameters/addUserToGroup';
import type { RemoveUserFromGroup } from '../parameters/removeUserFromGroup';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Add the given User identified by username to the given Group identified by groupName.
 *
 * This method is idempotent i.e., if the membership already exists then no action will be taken.
 */
export async function addUserToGroup(
  client: Client,
  parameters: AddUserToGroup,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/user/${encodeURIComponent(parameters.username)}/group/${encodeURIComponent(parameters.groupName)}`,
    method: 'PUT',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Removes the given User identified by username from the given Group identified by groupName.
 *
 * This method is idempotent i.e., if the membership already exists then no action will be taken.
 */
export async function removeUserFromGroup(
  client: Client,
  parameters: RemoveUserFromGroup,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/user/${encodeURIComponent(parameters.username)}/group/${encodeURIComponent(parameters.groupName)}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}
