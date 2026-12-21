import { ServerInformationSchema, type ServerInformation } from '../models/serverInformation';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/** Returns information about the current application build running on this instance. */
export async function getServerInformation(client: Client, options?: RequestOptions): Promise<ServerInformation> {
  const config: SendRequestOptions<ServerInformation> = {
    url: '/rest/api/server-information',
    method: 'GET',
    schema: ServerInformationSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}
