import { requestPages, type PaginatedResponse } from '#/core/paginatedResponse';
import { LabelsGetSchema, type LabelsGet } from '../models/labelsGet';
import { PopularLabelsSchema, type PopularLabels } from '../models/popularLabels';
import { RecentLabelsSchema, type RecentLabels } from '../models/recentLabels';
import { RelatedLabelsSchema, type RelatedLabels } from '../models/relatedLabels';
import type { GetLabels } from '../parameters/getLabels';
import type { GetPopularLabels } from '../parameters/getPopularLabels';
import type { GetRecentLabels } from '../parameters/getRecentLabels';
import type { GetRelatedLabels } from '../parameters/getRelatedLabels';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Returns a paginated list of labels matching the given label name, namespace, space (via space key) or owner. Leave
 * query params empty to ignore.
 *
 * Example request URI(s): `http://example.com/confluence/rest/api/label/labels?spaceKey=MYS&namespace=global&limit=3`
 */
export function getLabels(
  client: Client,
  parameters?: GetLabels,
  options?: RequestOptions,
): PaginatedResponse<LabelsGet> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetLabels;

      const config: SendRequestOptions<LabelsGet> = {
        url: '/rest/api/label/labels',
        method: 'GET',
        searchParams: {
          spaceKey: parameters.spaceKey,
          owner: parameters.owner,
          start: parameters.start,
          limit: parameters.limit,
          namespace: parameters.namespace,
          labelName: parameters.labelName,
        },
        schema: LabelsGetSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Returns a paginated list of the most popular labels within a Confluence instance. This includes Labels used by Pages,
 * Blog Posts, and other Content types. Labels are sorted based on number of occurrences from the most to the least
 * used. Only global labels are considered in this list.
 *
 * Example request URI's: `https://example.com/confluence/rest/api/label/popular`
 * `https://example.com/confluence/rest/api/label/popular?start=2&limit=1`
 */
export function getPopularLabels(
  client: Client,
  parameters?: GetPopularLabels,
  options?: RequestOptions,
): PaginatedResponse<PopularLabels> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetPopularLabels;

      const config: SendRequestOptions<PopularLabels> = {
        url: '/rest/api/label/popular',
        method: 'GET',
        searchParams: {
          limit: parameters.limit,
          start: parameters.start,
        },
        schema: PopularLabelsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Returns a paginated list of recently used labels within a Confluence instance. Labels are sorted from the most to the
 * least recently used. Only global labels are considered in this list.
 *
 * Example request URI's: `https://example.com/confluence/rest/api/label/recent`
 * `https://example.com/confluence/rest/api/label/recent?start=2&limit=1`
 */
export function getRecentLabels(
  client: Client,
  parameters?: GetRecentLabels,
  options?: RequestOptions,
): PaginatedResponse<RecentLabels> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetRecentLabels;

      const config: SendRequestOptions<RecentLabels> = {
        url: '/rest/api/label/recent',
        method: 'GET',
        searchParams: {
          limit: parameters.limit,
          start: parameters.start,
        },
        schema: RecentLabelsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Return a paginated list of labels related to the given label name sorted by frequency of use in descending order. The
 * current process for identifying related labels solely examines global labels, but it may change in the future.
 *
 * The max number of labels that the API can respond with is limited, as we are filtering the access for each label.
 * This is set to 10000 by default but can be modified by the system property
 * `confluence.rest.labels.related.max.to.process`.
 *
 * Example request URI's: `https://example.com/confluence/rest/api/label/test_label_name/related`
 * `https://example.com/confluence/rest/api/label/my:test_label_name/related?limit=200`
 */
export function getRelatedLabels(
  client: Client,
  parameters: GetRelatedLabels,
  options?: RequestOptions,
): PaginatedResponse<RelatedLabels> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetRelatedLabels;

      const config: SendRequestOptions<RelatedLabels> = {
        url: `/rest/api/label/${encodeURIComponent(parameters.labelName)}/related`,
        method: 'GET',
        searchParams: {
          start: parameters.start,
          limit: parameters.limit,
        },
        schema: RelatedLabelsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}
