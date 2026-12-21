import { SpaceSchema, type Space } from '../models/space';
import type { CreatePersonalSpace } from '../parameters/createPersonalSpace';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Creates a personal space for a user.
 *
 * Example request URI:
 *
 * `http://example.com/confluence/rest/api/admin/space/personal/morganlee`
 */
export async function createPersonalSpace(
  client: Client,
  parameters: CreatePersonalSpace,
  options?: RequestOptions,
): Promise<Space> {
  const config: SendRequestOptions<Space> = {
    url: `/rest/api/admin/space/personal/${encodeURIComponent(parameters.username)}`,
    method: 'POST',
    body: {
      description: parameters.description,
      isPrivate: parameters.isPrivate,
      private: parameters.private,
    },
    schema: SpaceSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}
