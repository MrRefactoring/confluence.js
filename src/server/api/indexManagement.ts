import { ReIndexTaskEntitySchema, type ReIndexTaskEntity } from '../models/reIndexTaskEntity';
import { MessageResponseSchema, type MessageResponse } from '../models/messageResponse';
import type { Reindex } from '../parameters/reindex';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Returns the current status of the most recent reindex operation. This includes information about progress, completion
 * status, elapsed time, and job ID.
 *
 * Example request URI: `http://example.com/confluence/rest/api/index/reindex`
 */
export async function reIndexStatus(client: Client, options?: RequestOptions): Promise<ReIndexTaskEntity> {
  const config: SendRequestOptions<ReIndexTaskEntity> = {
    url: '/rest/api/index/reindex',
    method: 'GET',
    schema: ReIndexTaskEntitySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Rebuilds Confluence's search index. This operation is only available to system administrators and may take
 * significant time to complete.
 *
 * Example request URI(s):
 *
 * - `http://example.com/confluence/rest/api/index/reindex`
 * - `http://example.com/confluence/rest/api/index/reindex?option=CONTENT_ONLY&spaceKey=DEMO`
 * - `http://example.com/confluence/rest/api/index/reindex?option=ATTACHMENT_ONLY&option=CONTENT_ONLY&spaceKey=DEMO&spaceKey=TEST`
 */
export async function reindex(client: Client, parameters: Reindex, options?: RequestOptions): Promise<MessageResponse> {
  const config: SendRequestOptions<MessageResponse> = {
    url: '/rest/api/index/reindex',
    method: 'POST',
    searchParams: {
      spaceKey: parameters.spaceKey,
      option: parameters.option,
    },
    schema: MessageResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Resets the status of the current in-progress reindex job. This is useful when a reindex job has failed/stalled and
 * needs to be cleared before starting a new reindex operation. This operation is only available to system
 * administrators.
 */
export async function resetJob(client: Client, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: '/rest/api/index/resetjob',
    method: 'PUT',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Removes all content from the search index, effectively clearing the entire search index. This operation is
 * destructive and will require a full reindex to restore search functionality. This operation is only available to
 * system administrators.
 *
 * **Warning**: This operation will remove all searchable content from the index. Users will not be able to search for
 * content until a reindex is performed.
 *
 * Example request URI: `http://example.com/confluence/rest/api/index/unindex`
 */
export async function unIndexAll(client: Client, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: '/rest/api/index/unindex',
    method: 'POST',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}
