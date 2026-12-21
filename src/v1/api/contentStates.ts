import { requestPages, type PaginatedResponse } from '#/core/paginatedResponse';
import { ContentStateResponseSchema, type ContentStateResponse } from '../models/contentStateResponse';
import { AvailableContentStatesSchema, type AvailableContentStates } from '../models/availableContentStates';
import { ContentStateSchema, type ContentState } from '../models/contentState';
import { ContentStateSettingsSchema, type ContentStateSettings } from '../models/contentStateSettings';
import { ContentArraySchema, type ContentArray } from '../models/contentArray';
import type { GetContentState } from '../parameters/getContentState';
import type { SetContentState } from '../parameters/setContentState';
import type { RemoveContentState } from '../parameters/removeContentState';
import type { GetAvailableContentStates } from '../parameters/getAvailableContentStates';
import type { GetSpaceContentStates } from '../parameters/getSpaceContentStates';
import type { GetContentStateSettings } from '../parameters/getContentStateSettings';
import type { GetContentsWithState } from '../parameters/getContentsWithState';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';
import { z } from 'zod';

/**
 * Gets the current content state of the draft or current version of content. To specify the draft version, set the
 * parameter status to draft, otherwise archived or current will get the relevant published state.
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content.
 */
export async function getContentState(
  client: Client,
  parameters: GetContentState,
  options?: RequestOptions,
): Promise<ContentStateResponse> {
  const config: SendRequestOptions<ContentStateResponse> = {
    url: `/wiki/rest/api/content/${parameters.id}/state`,
    method: 'GET',
    searchParams: {
      status: parameters.status,
    },
    schema: ContentStateResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Sets the content state of the content specified and creates a new version (publishes the content without changing the
 * body) of the content with the new state.
 *
 * You may pass in either an id of a state, or the name and color of a desired new state. If all 3 are passed in, id
 * will be used. If the name and color passed in already exist under the current user's existing custom states, the
 * existing state will be reused. If custom states are disabled in the space of the content (which can be determined by
 * getting the content state space settings of the content's space) then this set will fail.
 *
 * You may not remove a content state via this PUT request. You must use the DELETE method. A specified state is
 * required in the body of this request.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the content.
 */
export async function setContentState(
  client: Client,
  parameters: SetContentState,
  options?: RequestOptions,
): Promise<ContentStateResponse> {
  const config: SendRequestOptions<ContentStateResponse> = {
    url: `/wiki/rest/api/content/${parameters.id}/state`,
    method: 'PUT',
    headers: {
      'X-Atlassian-Token': 'no-check',
    },
    searchParams: {
      status: parameters.status,
    },
    body: parameters.body,
    schema: ContentStateResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Removes the content state of the content specified and creates a new version (publishes the content without changing
 * the body) of the content with the new status.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the content.
 */
export async function removeContentState(
  client: Client,
  parameters: RemoveContentState,
  options?: RequestOptions,
): Promise<ContentStateResponse> {
  const config: SendRequestOptions<ContentStateResponse> = {
    url: `/wiki/rest/api/content/${parameters.id}/state`,
    method: 'DELETE',
    headers: {
      'X-Atlassian-Token': 'no-check',
    },
    searchParams: {
      status: parameters.status,
    },
    schema: ContentStateResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Gets content states that are available for the content to be set as. Will return all enabled Space Content States.
 * Will only return most the 3 most recently published custom content states to match UI editor list. To get all custom
 * content states, use the /content-states endpoint.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the content.
 */
export async function getAvailableContentStates(
  client: Client,
  parameters: GetAvailableContentStates,
  options?: RequestOptions,
): Promise<AvailableContentStates> {
  const config: SendRequestOptions<AvailableContentStates> = {
    url: `/wiki/rest/api/content/${parameters.id}/state/available`,
    method: 'GET',
    schema: AvailableContentStatesSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Get custom content states that authenticated user has created.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required** Must have user authentication.
 */
export async function getCustomContentStates(client: Client, options?: RequestOptions): Promise<ContentState[]> {
  const config: SendRequestOptions<ContentState[]> = {
    url: '/wiki/rest/api/content-states',
    method: 'GET',
    schema: z.array(ContentStateSchema),
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Get content states that are suggested in the space.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: 'View' permission for the space.
 */
export async function getSpaceContentStates(
  client: Client,
  parameters: GetSpaceContentStates,
  options?: RequestOptions,
): Promise<ContentState[]> {
  const config: SendRequestOptions<ContentState[]> = {
    url: `/wiki/rest/api/space/${parameters.spaceKey}/state`,
    method: 'GET',
    schema: z.array(ContentStateSchema),
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Get object describing whether content states are allowed at all, if custom content states or space content states are
 * restricted, and a list of space content states allowed for the space if they are not restricted.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: 'Admin' permission for the space.
 */
export async function getContentStateSettings(
  client: Client,
  parameters: GetContentStateSettings,
  options?: RequestOptions,
): Promise<ContentStateSettings> {
  const config: SendRequestOptions<ContentStateSettings> = {
    url: `/wiki/rest/api/space/${parameters.spaceKey}/state/settings`,
    method: 'GET',
    schema: ContentStateSettingsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns all content that has the provided content state in a space.
 *
 * If the expand query parameter is used with the `body.export_view` and/or `body.styled_view` properties, then the
 * query limit parameter will be restricted to a maximum value of 25.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: 'View' permission for the space.
 */
export function getContentsWithState(
  client: Client,
  parameters: GetContentsWithState,
  options?: RequestOptions,
): PaginatedResponse<ContentArray> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetContentsWithState;

      const config: SendRequestOptions<ContentArray> = {
        url: `/wiki/rest/api/space/${parameters.spaceKey}/state/content`,
        method: 'GET',
        searchParams: {
          'state-id': parameters['state-id'],
          expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
          limit: parameters.limit,
          start: parameters.start,
        },
        schema: ContentArraySchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}
