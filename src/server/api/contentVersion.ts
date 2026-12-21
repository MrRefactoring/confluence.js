import type { DeleteContentHistory } from '../parameters/deleteContentHistory';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Delete a historical version of a page or a blogpost. Current user must have edit permission on content, or it will
 * throw a permission exception.
 */
export async function deleteContentHistory(
  client: Client,
  parameters: DeleteContentHistory,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/content/${encodeURIComponent(parameters.id)}/version/${encodeURIComponent(parameters.versionNumber)}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}
