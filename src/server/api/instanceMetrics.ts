import { InstanceMetricsSchema, type InstanceMetrics } from '../models/instanceMetrics';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/** Returns simple metrics about this instance. */
export async function getInstanceMetrics(client: Client, options?: RequestOptions): Promise<InstanceMetrics> {
  const config: SendRequestOptions<InstanceMetrics> = {
    url: '/rest/api/instance-metrics',
    method: 'GET',
    schema: InstanceMetricsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}
