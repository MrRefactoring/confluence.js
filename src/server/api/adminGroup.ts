import { GroupSchema, type Group } from '../models/group';
import type { CreateGroup } from '../parameters/createGroup';
import type { DeleteGroup } from '../parameters/deleteGroup';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/** Creates the given group identified by name. */
export async function createGroup(client: Client, parameters: CreateGroup, options?: RequestOptions): Promise<Group> {
  const config: SendRequestOptions<Group> = {
    url: '/rest/api/admin/group',
    method: 'POST',
    body: {
      name: parameters.name,
      type: parameters.type,
      _links: parameters._links,
    },
    schema: GroupSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Deletes the given group identified by name. */
export async function deleteGroup(client: Client, parameters: DeleteGroup, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/admin/group/${encodeURIComponent(parameters.groupName)}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}
