import { requestPages, type PaginatedResponse } from '#/core/paginatedResponse';
import { ContentPropertiesSchema, type ContentProperties } from '../models/contentProperties';
import { JsonContentPropertySchema, type JsonContentProperty } from '../models/jsonContentProperty';
import type { GetContentProperties } from '../parameters/getContentProperties';
import type { CreateContentProperty } from '../parameters/createContentProperty';
import type { GetContentProperty } from '../parameters/getContentProperty';
import type { CreateContentPropertyByKey } from '../parameters/createContentPropertyByKey';
import type { UpdateContentProperty } from '../parameters/updateContentProperty';
import type { DeleteContentProperty } from '../parameters/deleteContentProperty';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Returns a paginated list of content properties. Example request URI(s):
 *
 * - `http://example.com/confluence/rest/api/content/1234/property?expand=content,version`
 */
export function getContentProperties(
  client: Client,
  parameters: GetContentProperties,
  options?: RequestOptions,
): PaginatedResponse<ContentProperties> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetContentProperties;

      const config: SendRequestOptions<ContentProperties> = {
        url: `/rest/api/content/${encodeURIComponent(parameters.id)}/property`,
        method: 'GET',
        searchParams: {
          expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
          limit: parameters.limit,
          start: parameters.start,
        },
        schema: ContentPropertiesSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/** Creates a new content property. */
export async function createContentProperty(
  client: Client,
  parameters: CreateContentProperty,
  options?: RequestOptions,
): Promise<JsonContentProperty> {
  const config: SendRequestOptions<JsonContentProperty> = {
    url: `/rest/api/content/${encodeURIComponent(parameters.id)}/property`,
    method: 'POST',
    body: parameters.body,
    schema: JsonContentPropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns a content property. Example request URI(s):
 *
 * - `http://example.com/confluence/rest/api/content/1234/property/example-property-key?expand=content,version`
 */
export async function getContentProperty(
  client: Client,
  parameters: GetContentProperty,
  options?: RequestOptions,
): Promise<JsonContentProperty> {
  const config: SendRequestOptions<JsonContentProperty> = {
    url: `/rest/api/content/${encodeURIComponent(parameters.id)}/property/${encodeURIComponent(parameters.key)}`,
    method: 'GET',
    searchParams: {
      expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
      limit: parameters.limit,
    },
    schema: JsonContentPropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

export async function createContentPropertyByKey(
  client: Client,
  parameters: CreateContentPropertyByKey,
  options?: RequestOptions,
): Promise<unknown> {
  const config: SendRequestOptions<unknown> = {
    url: `/rest/api/content/${encodeURIComponent(parameters.id)}/property/${encodeURIComponent(parameters.key)}`,
    method: 'POST',
    body: parameters.body,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Updates a content property. The body contains the representation of the content property. Must include the property
 * id, and the new version number. Attempts to create a new content property if the given version number is `1`
 */
export async function updateContentProperty(
  client: Client,
  parameters: UpdateContentProperty,
  options?: RequestOptions,
): Promise<JsonContentProperty> {
  const config: SendRequestOptions<JsonContentProperty> = {
    url: `/rest/api/content/${encodeURIComponent(parameters.id)}/property/${encodeURIComponent(parameters.key)}`,
    method: 'PUT',
    searchParams: {
      expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
    },
    body: parameters.body,
    schema: JsonContentPropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Deletes a content property. */
export async function deleteContentProperty(
  client: Client,
  parameters: DeleteContentProperty,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/content/${encodeURIComponent(parameters.id)}/property/${encodeURIComponent(parameters.key)}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}
