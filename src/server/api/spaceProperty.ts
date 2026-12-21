import { requestPages, type PaginatedResponse } from '#/core/paginatedResponse';
import { SpacePropertiesSchema, type SpaceProperties } from '../models/spaceProperties';
import { JsonSpacePropertySchema, type JsonSpaceProperty } from '../models/jsonSpaceProperty';
import type { GetSpaceProperties } from '../parameters/getSpaceProperties';
import type { CreateSpaceProperty } from '../parameters/createSpaceProperty';
import type { GetSpaceProperty } from '../parameters/getSpaceProperty';
import type { CreateSpacePropertyByKey } from '../parameters/createSpacePropertyByKey';
import type { UpdateSpaceProperty } from '../parameters/updateSpaceProperty';
import type { DeleteSpaceProperty } from '../parameters/deleteSpaceProperty';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Returns a paginated list of space properties.
 *
 * Example request URI:
 *
 * `http://example.com/confluence/rest/api/space/TST/property?expand=space,version`
 */
export function getSpaceProperties(
  client: Client,
  parameters: GetSpaceProperties,
  options?: RequestOptions,
): PaginatedResponse<SpaceProperties> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetSpaceProperties;

      const config: SendRequestOptions<SpaceProperties> = {
        url: `/rest/api/space/${encodeURIComponent(parameters.spaceKey)}/property`,
        method: 'GET',
        searchParams: {
          expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
          limit: parameters.limit,
          start: parameters.start,
        },
        schema: SpacePropertiesSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/** Creates a new space property. */
export async function createSpaceProperty(
  client: Client,
  parameters: CreateSpaceProperty,
  options?: RequestOptions,
): Promise<JsonSpaceProperty> {
  const config: SendRequestOptions<JsonSpaceProperty> = {
    url: `/rest/api/space/${encodeURIComponent(parameters.spaceKey)}/property`,
    method: 'POST',
    body: {
      key: parameters.key,
      value: parameters.value,
      version: parameters.version,
      space: parameters.space,
      spaceRef: parameters.spaceRef,
      _links: parameters._links,
      _expandable: parameters._expandable,
    },
    schema: JsonSpacePropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns a space property.
 *
 * Example request URI:
 *
 * `http://example.com/confluence/rest/api/space/TST/property/example-property-key?expand=space,version`
 */
export async function getSpaceProperty(
  client: Client,
  parameters: GetSpaceProperty,
  options?: RequestOptions,
): Promise<JsonSpaceProperty> {
  const config: SendRequestOptions<JsonSpaceProperty> = {
    url: `/rest/api/space/${encodeURIComponent(parameters.spaceKey)}/property/${encodeURIComponent(parameters.key)}`,
    method: 'GET',
    searchParams: {
      expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
      limit: parameters.limit,
      start: parameters.start,
    },
    schema: JsonSpacePropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Create a space property with a specific key. */
export async function createSpacePropertyByKey(
  client: Client,
  parameters: CreateSpacePropertyByKey,
  options?: RequestOptions,
): Promise<JsonSpaceProperty> {
  const config: SendRequestOptions<JsonSpaceProperty> = {
    url: `/rest/api/space/${encodeURIComponent(parameters.spaceKey)}/property/${encodeURIComponent(parameters.key)}`,
    method: 'POST',
    body: parameters.body,
    schema: JsonSpacePropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Updates a space property.The body contains the representation of the space property. Must include new version
 * number.If the given version number is 1, attempts to create a new space property.
 */
export async function updateSpaceProperty(
  client: Client,
  parameters: UpdateSpaceProperty,
  options?: RequestOptions,
): Promise<JsonSpaceProperty> {
  const config: SendRequestOptions<JsonSpaceProperty> = {
    url: `/rest/api/space/${encodeURIComponent(parameters.spaceKey)}/property/${encodeURIComponent(parameters.key)}`,
    method: 'PUT',
    body: parameters.body,
    schema: JsonSpacePropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes a space property.
 *
 * Example request URI:
 *
 * `http://example.com/confluence/rest/api/space/TST/property/example-property-key?expand=space,version`
 */
export async function deleteSpaceProperty(
  client: Client,
  parameters: DeleteSpaceProperty,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/space/${encodeURIComponent(parameters.spaceKey)}/property/${encodeURIComponent(parameters.key)}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}
