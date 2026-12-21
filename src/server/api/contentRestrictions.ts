import { MockRestrictionsResponseSchema, type MockRestrictionsResponse } from '../models/mockRestrictionsResponse';
import { OperationRestrictionSchema, type OperationRestriction } from '../models/operationRestriction';
import { RestrictionsUpdateSchema, type RestrictionsUpdate } from '../models/restrictionsUpdate';
import type { GetRestrictionsByOperation } from '../parameters/getRestrictionsByOperation';
import type { GetRestrictionsForOperation } from '../parameters/getRestrictionsForOperation';
import type { GetRelevantViewRestrictions } from '../parameters/getRelevantViewRestrictions';
import type { UpdateRestrictions } from '../parameters/updateRestrictions';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/** Returns info about all restrictions by operation. */
export async function getRestrictionsByOperation(
  client: Client,
  parameters: GetRestrictionsByOperation,
  options?: RequestOptions,
): Promise<MockRestrictionsResponse> {
  const config: SendRequestOptions<MockRestrictionsResponse> = {
    url: `/rest/api/content/${encodeURIComponent(parameters.id)}/restriction/byOperation`,
    method: 'GET',
    searchParams: {
      expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
    },
    schema: MockRestrictionsResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Returns info about all restrictions of given operation. */
export async function getRestrictionsForOperation(
  client: Client,
  parameters: GetRestrictionsForOperation,
  options?: RequestOptions,
): Promise<OperationRestriction> {
  const config: SendRequestOptions<OperationRestriction> = {
    url: `/rest/api/content/${encodeURIComponent(parameters.id)}/restriction/byOperation/${encodeURIComponent(parameters.operationKey)}`,
    method: 'GET',
    searchParams: {
      expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
      limit: parameters.limit,
      start: parameters.start,
    },
    schema: OperationRestrictionSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Returns relevant view restriction both direct and inherited for a single content. */
export async function getRelevantViewRestrictions(
  client: Client,
  parameters: GetRelevantViewRestrictions,
  options?: RequestOptions,
): Promise<MockRestrictionsResponse> {
  const config: SendRequestOptions<MockRestrictionsResponse> = {
    url: `/rest/api/content/${encodeURIComponent(parameters.id)}/restriction/relevantViewRestrictions`,
    method: 'GET',
    searchParams: {
      expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
      limit: parameters.limit,
      start: parameters.start,
    },
    schema: MockRestrictionsResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Sets all the restrictions specified to a piece of content identified by `contentId`. Setting per-content restrictions
 * is currently allowed for Pages or BlogPosts only.
 *
 * Example request URI:
 *
 * `http://example.com/confluence/rest/content/1234567/restriction?expand=`
 *
 * The payload uses the same schema as returned by the GET requests from
 * `/rest/api/content/{id}/restriction/byOperation*` which can be used as a template but is not necessary.
 *
 * Example request for a single content restriction:
 *
 * ```json
 * [ { "operation": "read", "restrictions": { "user": [ { "type": "known", "username": "admin" } ] } }, { "operation": "update", "restrictions": { "user": [ { "type": "known", "username": "admin" } ] } } ]
 * ```
 *
 * Example request for updating two ContentRestrictions:
 *
 * ```json
 * [ { "operation": "update", "restrictions": { "user": [ { "type": "known", "username": "admin" } ] } }, { "operation": "read", "restrictions": { "user": [ { "type": "known", "username": "fred" }, { "type": "known", "username": "admin" } ] } } ]
 * ```
 *
 * Rules for using this method:
 *
 * - The provided ContentRestrictions will overwrite any existing restrictions on the Content for the corresponding
 *   operations.
 * - If the provided `ContentRestriction` lacks any supported operations, the restrictions for the operations will not be
 *   altered.
 * - Setting `users` and/or `groups` map entries as empty arrays will remove the corresponding content restrictions.
 * - Missing `users` and/or `groups` map entries means the corresponding operation's user/group content restrictions won't
 *   be changed.
 * - Modifying restrictions to revoke the requesting user's access is prohibited.
 * - 'update' restrictions requires 'read' restrictions for same user/group.
 */
export async function updateRestrictions(
  client: Client,
  parameters: UpdateRestrictions,
  options?: RequestOptions,
): Promise<RestrictionsUpdate> {
  const config: SendRequestOptions<RestrictionsUpdate> = {
    url: `/rest/api/content/${encodeURIComponent(parameters.id)}/restriction`,
    method: 'PUT',
    searchParams: {
      expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
      limit: parameters.limit,
      start: parameters.start,
    },
    body: parameters.body,
    schema: RestrictionsUpdateSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}
