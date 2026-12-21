import { requestPages, type PaginatedResponse } from '#/core/paginatedResponse';
import { LongTaskStatusSchema, type LongTaskStatus } from '../models/longTaskStatus';
import { TasksSchema, type Tasks } from '../models/tasks';
import type { GetTask } from '../parameters/getTask';
import type { GetTasks } from '../parameters/getTasks';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/** Returns information about a long-running task. */
export async function getTask(client: Client, parameters: GetTask, options?: RequestOptions): Promise<LongTaskStatus> {
  const config: SendRequestOptions<LongTaskStatus> = {
    url: `/rest/api/longtask/${encodeURIComponent(parameters.id)}`,
    method: 'GET',
    searchParams: {
      expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
    },
    schema: LongTaskStatusSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Returns information about all tracked long-running tasks. */
export function getTasks(client: Client, parameters?: GetTasks, options?: RequestOptions): PaginatedResponse<Tasks> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetTasks;

      const config: SendRequestOptions<Tasks> = {
        url: '/rest/api/longtask',
        method: 'GET',
        searchParams: {
          expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
          limit: parameters.limit,
          start: parameters.start,
        },
        schema: TasksSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}
