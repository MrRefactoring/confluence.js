import { requestPages, type PaginatedResponse } from '#/core/paginatedResponse';
import { ContentRestrictionArraySchema, type ContentRestrictionArray } from '../models/contentRestrictionArray';
import {
  GetRestrictionsByOperationSchema,
  type GetRestrictionsByOperation,
} from '../models/getRestrictionsByOperation';
import { ContentRestrictionSchema, type ContentRestriction } from '../models/contentRestriction';
import type { GetRestrictions } from '../parameters/getRestrictions';
import type { AddRestrictions } from '../parameters/addRestrictions';
import type { UpdateRestrictions } from '../parameters/updateRestrictions';
import type { DeleteRestrictions } from '../parameters/deleteRestrictions';
import type { GetRestrictionsByOperation as GetRestrictionsByOperationParameters } from '../parameters/getRestrictionsByOperation';
import type { GetRestrictionsForOperation } from '../parameters/getRestrictionsForOperation';
import type { GetIndividualGroupRestrictionStatusByGroupId } from '../parameters/getIndividualGroupRestrictionStatusByGroupId';
import type { AddGroupToContentRestrictionByGroupId } from '../parameters/addGroupToContentRestrictionByGroupId';
import type { RemoveGroupFromContentRestriction } from '../parameters/removeGroupFromContentRestriction';
import type { GetContentRestrictionStatusForUser } from '../parameters/getContentRestrictionStatusForUser';
import type { AddUserToContentRestriction } from '../parameters/addUserToContentRestriction';
import type { RemoveUserFromContentRestriction } from '../parameters/removeUserFromContentRestriction';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Deprecated, use the [Content
 * Permissions](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-content-permissions/) endpoints of
 * [Confluence's v2 API](https://developer.atlassian.com/cloud/confluence/rest/v2/intro/).
 *
 * Returns the restrictions on a piece of content.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content.
 *
 * @deprecated Deprecated by Atlassian.
 */
export function getRestrictions(
  client: Client,
  parameters: GetRestrictions,
  options?: RequestOptions,
): PaginatedResponse<ContentRestrictionArray> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetRestrictions;

      const config: SendRequestOptions<ContentRestrictionArray> = {
        url: `/wiki/rest/api/content/${parameters.id}/restriction`,
        method: 'GET',
        searchParams: {
          expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
          start: parameters.start,
          limit: parameters.limit,
        },
        schema: ContentRestrictionArraySchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Deprecated, use the [Content
 * Permissions](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-content-permissions/) endpoints of
 * [Confluence's v2 API](https://developer.atlassian.com/cloud/confluence/rest/v2/intro/).
 *
 * Adds the supplied users and groups to the content's restrictions, preserving existing restrictions. Use `read` for
 * viewing restrictions and `update` for editing restrictions. Omitted or empty user and group lists add no
 * restrictions.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the content.
 *
 * @deprecated Deprecated by Atlassian.
 */
export async function addRestrictions(
  client: Client,
  parameters: AddRestrictions,
  options?: RequestOptions,
): Promise<ContentRestrictionArray> {
  const config: SendRequestOptions<ContentRestrictionArray> = {
    url: `/wiki/rest/api/content/${parameters.id}/restriction`,
    method: 'POST',
    headers: {
      'X-Atlassian-Token': 'no-check',
    },
    searchParams: {
      expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
    },
    body: parameters.body,
    schema: ContentRestrictionArraySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deprecated, use the [Content
 * Permissions](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-content-permissions/) endpoints of
 * [Confluence's v2 API](https://developer.atlassian.com/cloud/confluence/rest/v2/intro/).
 *
 * Updates restrictions for a piece of content. For each operation in the request, the supplied `user` and `group` lists
 * replace the corresponding existing lists. Omitted operations and omitted user or group lists are preserved. An
 * explicitly empty list (`{"results": []}` or `[]`) clears that list.
 *
 * Use `read` for viewing restrictions and `update` for editing restrictions. While content remains view restricted, an
 * editor must also be able to view it. Removing an editor's `read` restriction while retaining their `update`
 * restriction returns `400`. Remove their `update` restriction too, or clear all `read` restrictions to remove direct
 * viewing restrictions. Restrictions inherited from ancestors still apply.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the content.
 *
 * @deprecated Deprecated by Atlassian.
 */
export async function updateRestrictions(
  client: Client,
  parameters: UpdateRestrictions,
  options?: RequestOptions,
): Promise<ContentRestrictionArray> {
  const config: SendRequestOptions<ContentRestrictionArray> = {
    url: `/wiki/rest/api/content/${parameters.id}/restriction`,
    method: 'PUT',
    headers: {
      'X-Atlassian-Token': 'no-check',
    },
    searchParams: {
      expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
    },
    body: parameters.body,
    schema: ContentRestrictionArraySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deprecated, use the [Content
 * Permissions](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-content-permissions/) endpoints of
 * [Confluence's v2 API](https://developer.atlassian.com/cloud/confluence/rest/v2/intro/).
 *
 * Removes all restrictions (read and update) on a piece of content.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the content.
 *
 * @deprecated Deprecated by Atlassian.
 */
export async function deleteRestrictions(
  client: Client,
  parameters: DeleteRestrictions,
  options?: RequestOptions,
): Promise<ContentRestrictionArray> {
  const config: SendRequestOptions<ContentRestrictionArray> = {
    url: `/wiki/rest/api/content/${parameters.id}/restriction`,
    method: 'DELETE',
    headers: {
      'X-Atlassian-Token': 'no-check',
    },
    searchParams: {
      expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
    },
    schema: ContentRestrictionArraySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deprecated, use the [Content
 * Permissions](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-content-permissions/) endpoints of
 * [Confluence's v2 API](https://developer.atlassian.com/cloud/confluence/rest/v2/intro/).
 *
 * Returns restrictions on a piece of content by operation. This method is similar to [Get
 * restrictions](#api-content-id-restriction-get) except that the operations are properties of the return object, rather
 * than items in a results array.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content.
 *
 * @deprecated Deprecated by Atlassian.
 */
export async function getRestrictionsByOperation(
  client: Client,
  parameters: GetRestrictionsByOperationParameters,
  options?: RequestOptions,
): Promise<GetRestrictionsByOperation> {
  const config: SendRequestOptions<GetRestrictionsByOperation> = {
    url: `/wiki/rest/api/content/${parameters.id}/restriction/byOperation`,
    method: 'GET',
    searchParams: {
      expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
    },
    schema: GetRestrictionsByOperationSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deprecated, use the [Content
 * Permissions](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-content-permissions/) endpoints of
 * [Confluence's v2 API](https://developer.atlassian.com/cloud/confluence/rest/v2/intro/).
 *
 * Returns the restictions on a piece of content for a given operation (read or update).
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content.
 *
 * @deprecated Deprecated by Atlassian.
 */
export async function getRestrictionsForOperation(
  client: Client,
  parameters: GetRestrictionsForOperation,
  options?: RequestOptions,
): Promise<ContentRestriction> {
  const config: SendRequestOptions<ContentRestriction> = {
    url: `/wiki/rest/api/content/${parameters.id}/restriction/byOperation/${parameters.operationKey}`,
    method: 'GET',
    searchParams: {
      expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
      start: parameters.start,
      limit: parameters.limit,
    },
    schema: ContentRestrictionSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deprecated, use the [Content
 * Permissions](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-content-permissions/) endpoints of
 * [Confluence's v2 API](https://developer.atlassian.com/cloud/confluence/rest/v2/intro/).
 *
 * Returns whether the specified content restriction applies to a group. For example, if a page with `id=123` has a
 * `read` restriction for the `123456` group id, the following request will return `true`:
 *
 * `/wiki/rest/api/content/123/restriction/byOperation/read/byGroupId/123456`
 *
 * Note that a response of `true` does not guarantee that the group can view the page, as it does not account for
 * account-inherited restrictions, space permissions, or even product access. For more information, see [Confluence
 * permissions](https://confluence.atlassian.com/x/_AozKw).
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content.
 *
 * @deprecated Deprecated by Atlassian.
 */
export async function getIndividualGroupRestrictionStatusByGroupId(
  client: Client,
  parameters: GetIndividualGroupRestrictionStatusByGroupId,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/wiki/rest/api/content/${parameters.id}/restriction/byOperation/${parameters.operationKey}/byGroupId/${parameters.groupId}`,
    method: 'GET',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deprecated, use the [Content
 * Permissions](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-content-permissions/) endpoints of
 * [Confluence's v2 API](https://developer.atlassian.com/cloud/confluence/rest/v2/intro/).
 *
 * Adds a group to a content restriction by Group Id. That is, grant read or update permission to the group for a piece
 * of content.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the content.
 *
 * @deprecated Deprecated by Atlassian.
 */
export async function addGroupToContentRestrictionByGroupId(
  client: Client,
  parameters: AddGroupToContentRestrictionByGroupId,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/wiki/rest/api/content/${parameters.id}/restriction/byOperation/${parameters.operationKey}/byGroupId/${parameters.groupId}`,
    method: 'PUT',
    headers: {
      'X-Atlassian-Token': 'no-check',
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deprecated, use the [Content
 * Permissions](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-content-permissions/) endpoints of
 * [Confluence's v2 API](https://developer.atlassian.com/cloud/confluence/rest/v2/intro/).
 *
 * Removes a group from a content restriction. That is, remove read or update permission for the group for a piece of
 * content.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the content.
 *
 * @deprecated Deprecated by Atlassian.
 */
export async function removeGroupFromContentRestriction(
  client: Client,
  parameters: RemoveGroupFromContentRestriction,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/wiki/rest/api/content/${parameters.id}/restriction/byOperation/${parameters.operationKey}/byGroupId/${parameters.groupId}`,
    method: 'DELETE',
    headers: {
      'X-Atlassian-Token': 'no-check',
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deprecated, use the [Content
 * Permissions](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-content-permissions/) endpoints of
 * [Confluence's v2 API](https://developer.atlassian.com/cloud/confluence/rest/v2/intro/).
 *
 * Returns whether the specified content restriction applies to a user. For example, if a page with `id=123` has a
 * `read` restriction for a user with an account ID of `384093:32b4d9w0-f6a5-3535-11a3-9c8c88d10192`, the following
 * request will return `true`:
 *
 * `/wiki/rest/api/content/123/restriction/byOperation/read/user?accountId=384093:32b4d9w0-f6a5-3535-11a3-9c8c88d10192`
 *
 * Note that a response of `true` does not guarantee that the user can view the page, as it does not account for
 * account-inherited restrictions, space permissions, or even product access. For more information, see [Confluence
 * permissions](https://confluence.atlassian.com/x/_AozKw).
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content.
 *
 * @deprecated Deprecated by Atlassian.
 */
export async function getContentRestrictionStatusForUser(
  client: Client,
  parameters: GetContentRestrictionStatusForUser,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/wiki/rest/api/content/${parameters.id}/restriction/byOperation/${parameters.operationKey}/user`,
    method: 'GET',
    searchParams: {
      key: parameters.key,
      username: parameters.username,
      accountId: parameters.accountId,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deprecated, use the [Content
 * Permissions](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-content-permissions/) endpoints of
 * [Confluence's v2 API](https://developer.atlassian.com/cloud/confluence/rest/v2/intro/).
 *
 * Adds a user to a content restriction. That is, grant read or update permission to the user for a piece of content.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the content.
 *
 * @deprecated Deprecated by Atlassian.
 */
export async function addUserToContentRestriction(
  client: Client,
  parameters: AddUserToContentRestriction,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/wiki/rest/api/content/${parameters.id}/restriction/byOperation/${parameters.operationKey}/user`,
    method: 'PUT',
    headers: {
      'X-Atlassian-Token': 'no-check',
    },
    searchParams: {
      key: parameters.key,
      username: parameters.username,
      accountId: parameters.accountId,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deprecated, use the [Content
 * Permissions](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-content-permissions/) endpoints of
 * [Confluence's v2 API](https://developer.atlassian.com/cloud/confluence/rest/v2/intro/).
 *
 * Removes a user from a content restriction. That is, remove read or update permission for the user for a piece of
 * content.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the content.
 *
 * @deprecated Deprecated by Atlassian.
 */
export async function removeUserFromContentRestriction(
  client: Client,
  parameters: RemoveUserFromContentRestriction,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/wiki/rest/api/content/${parameters.id}/restriction/byOperation/${parameters.operationKey}/user`,
    method: 'DELETE',
    headers: {
      'X-Atlassian-Token': 'no-check',
    },
    searchParams: {
      key: parameters.key,
      username: parameters.username,
      accountId: parameters.accountId,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}
