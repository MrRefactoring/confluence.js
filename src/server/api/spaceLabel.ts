import { requestPages, type PaginatedResponse } from '#/core/paginatedResponse';
import { SpaceLabelsSchema, type SpaceLabels } from '../models/spaceLabels';
import { PopularSpaceLabelsSchema, type PopularSpaceLabels } from '../models/popularSpaceLabels';
import { RecentSpaceLabelsSchema, type RecentSpaceLabels } from '../models/recentSpaceLabels';
import { RelatedSpaceLabelsSchema, type RelatedSpaceLabels } from '../models/relatedSpaceLabels';
import type { GetSpaceLabels } from '../parameters/getSpaceLabels';
import type { GetPopularSpaceLabels } from '../parameters/getPopularSpaceLabels';
import type { GetRecentSpaceLabels } from '../parameters/getRecentSpaceLabels';
import type { GetRelatedSpaceLabels } from '../parameters/getRelatedSpaceLabels';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Returns a paginated list of all Labels used by Content within the given Space. This includes Labels used by Pages,
 * Blog Posts, and other Content types.
 *
 * Example request URI: `https://example.com/confluence/rest/api/space/TEST/labels`
 */
export function getSpaceLabels(
  client: Client,
  parameters: GetSpaceLabels,
  options?: RequestOptions,
): PaginatedResponse<SpaceLabels> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetSpaceLabels;

      const config: SendRequestOptions<SpaceLabels> = {
        url: `/rest/api/space/${encodeURIComponent(parameters.spaceKey)}/labels`,
        method: 'GET',
        searchParams: {
          limit: parameters.limit,
          start: parameters.start,
        },
        schema: SpaceLabelsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Returns a paginated list of all Labels used by Content within the given Space.This includes Labels used by Pages,
 * Blog Posts, and other Content types.
 *
 * Example request URI(s): `https://example.com/confluence/rest/api/space/TEST/labels/popular`
 */
export function getPopularSpaceLabels(
  client: Client,
  parameters: GetPopularSpaceLabels,
  options?: RequestOptions,
): PaginatedResponse<PopularSpaceLabels> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetPopularSpaceLabels;

      const config: SendRequestOptions<PopularSpaceLabels> = {
        url: `/rest/api/space/${encodeURIComponent(parameters.spaceKey)}/labels/popular`,
        method: 'GET',
        searchParams: {
          limit: parameters.limit,
          start: parameters.start,
        },
        schema: PopularSpaceLabelsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Returns a paginated list of the most recent Labels used by Content within the given Space.This includes Labels used
 * by Pages, Blog Posts, and other Content types.
 *
 * Example request URI: `https://example.com/confluence/rest/api/space/TEST/labels/recent`
 */
export function getRecentSpaceLabels(
  client: Client,
  parameters: GetRecentSpaceLabels,
  options?: RequestOptions,
): PaginatedResponse<RecentSpaceLabels> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetRecentSpaceLabels;

      const config: SendRequestOptions<RecentSpaceLabels> = {
        url: `/rest/api/space/${encodeURIComponent(parameters.spaceKey)}/labels/recent`,
        method: 'GET',
        searchParams: {
          limit: parameters.limit,
          start: parameters.start,
        },
        schema: RecentSpaceLabelsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Returns a paginated list of related Labels used by Content within the given Space.A Label is defined as being related
 * to another when it is found attached to the same Content as the Label specified in the request.
 *
 * Example request URI: `https://example.com/confluence/rest/api/space/TEST/labels/example-label/related`
 */
export function getRelatedSpaceLabels(
  client: Client,
  parameters: GetRelatedSpaceLabels,
  options?: RequestOptions,
): PaginatedResponse<RelatedSpaceLabels> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetRelatedSpaceLabels;

      const config: SendRequestOptions<RelatedSpaceLabels> = {
        url: `/rest/api/space/${encodeURIComponent(parameters.spaceKey)}/labels/${encodeURIComponent(parameters.labelName)}/related`,
        method: 'GET',
        searchParams: {
          limit: parameters.limit,
          start: parameters.start,
        },
        schema: RelatedSpaceLabelsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}
