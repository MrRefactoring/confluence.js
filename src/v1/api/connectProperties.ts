import { GetAppPropertyKeysSchema, type GetAppPropertyKeys } from '../models/getAppPropertyKeys';
import { GetAppPropertySchema, type GetAppProperty } from '../models/getAppProperty';
import type { GetAppPropertyKeys as GetAppPropertyKeysParameters } from '../parameters/getAppPropertyKeys';
import type { GetAppProperty as GetAppPropertyParameters } from '../parameters/getAppProperty';
import type { SetAppProperty } from '../parameters/setAppProperty';
import type { DeleteAppProperty } from '../parameters/deleteAppProperty';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

export async function getAppPropertyKeys(
  client: Client,
  parameters: GetAppPropertyKeysParameters,
  options?: RequestOptions,
): Promise<GetAppPropertyKeys> {
  const config: SendRequestOptions<GetAppPropertyKeys> = {
    url: `/wiki/rest/atlassian-connect/1/addons/${encodeURIComponent(parameters.addonKey)}/properties`,
    method: 'GET',
    schema: GetAppPropertyKeysSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

export async function getAppProperty(
  client: Client,
  parameters: GetAppPropertyParameters,
  options?: RequestOptions,
): Promise<GetAppProperty> {
  const config: SendRequestOptions<GetAppProperty> = {
    url: `/wiki/rest/atlassian-connect/1/addons/${encodeURIComponent(parameters.addonKey)}/properties/${encodeURIComponent(parameters.propertyKey)}`,
    method: 'GET',
    schema: GetAppPropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

export async function setAppProperty(
  client: Client,
  parameters: SetAppProperty,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/wiki/rest/atlassian-connect/1/addons/${encodeURIComponent(parameters.addonKey)}/properties/${encodeURIComponent(parameters.propertyKey)}`,
    method: 'PUT',
    headers: {
      'X-Atlassian-Token': 'no-check',
    },
    body: parameters.body,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

export async function deleteAppProperty(
  client: Client,
  parameters: DeleteAppProperty,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/wiki/rest/atlassian-connect/1/addons/${encodeURIComponent(parameters.addonKey)}/properties/${encodeURIComponent(parameters.propertyKey)}`,
    method: 'DELETE',
    headers: {
      'X-Atlassian-Token': 'no-check',
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}
