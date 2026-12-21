import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/** Returns the access mode status for Confluence. */
export async function getAccessModeStatus(client: Client, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: '/rest/api/accessmode',
    method: 'GET',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}
