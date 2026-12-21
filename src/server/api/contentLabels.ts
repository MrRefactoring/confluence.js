import { requestPages, type PaginatedResponse } from '#/core/paginatedResponse';
import { ContentLabelsSchema, type ContentLabels } from '../models/contentLabels';
import { LabelsAddSchema, type LabelsAdd } from '../models/labelsAdd';
import type { GetContentLabels } from '../parameters/getContentLabels';
import type { AddLabels } from '../parameters/addLabels';
import type { DeleteLabelWithQueryParam } from '../parameters/deleteLabelWithQueryParam';
import type { DeleteLabel } from '../parameters/deleteLabel';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Returns the list of labels on a piece of Content. Example request URI(s):
 *
 * - `http://example.com/confluence/rest/api/content/1234/label`
 * - `http://example.com/confluence/rest/api/content/1234/label?prefix=global&start=0&limit=200`
 */
export function getContentLabels(
  client: Client,
  parameters: GetContentLabels,
  options?: RequestOptions,
): PaginatedResponse<ContentLabels> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetContentLabels;

      const config: SendRequestOptions<ContentLabels> = {
        url: `/rest/api/content/${encodeURIComponent(parameters.id)}/label`,
        method: 'GET',
        searchParams: {
          prefix: parameters.prefix,
          limit: parameters.limit,
          start: parameters.start,
        },
        schema: ContentLabelsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/** Adds a list of labels to the specified content. The body is the json representation of the list. */
export async function addLabels(client: Client, parameters: AddLabels, options?: RequestOptions): Promise<LabelsAdd> {
  const config: SendRequestOptions<LabelsAdd> = {
    url: `/rest/api/content/${encodeURIComponent(parameters.id)}/label`,
    method: 'POST',
    body: parameters.body,
    schema: LabelsAddSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Deletes a labels to the specified content. */
export async function deleteLabelWithQueryParam(
  client: Client,
  parameters: DeleteLabelWithQueryParam,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/content/${encodeURIComponent(parameters.id)}/label`,
    method: 'DELETE',
    searchParams: {
      name: parameters.name,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes a labels to the specified content. The body is the json representation of the list. When calling this method
 * through REST the label parameter doesn't accept `/` characters in label names, because of security constraints. For
 * this case please use the query parameter version of this method (`/content/{id}/label?name={label}`)
 */
export async function deleteLabel(client: Client, parameters: DeleteLabel, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/content/${encodeURIComponent(parameters.id)}/label/${encodeURIComponent(parameters.label)}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}
