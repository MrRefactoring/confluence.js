import { requestPages, type PaginatedResponse } from '#/core/paginatedResponse';
import { AttachmentLabelsSchema, type AttachmentLabels } from '../models/attachmentLabels';
import { BlogPostLabelsSchema, type BlogPostLabels } from '../models/blogPostLabels';
import { CustomContentLabelsSchema, type CustomContentLabels } from '../models/customContentLabels';
import { LabelsSchema, type Labels } from '../models/labels';
import { PageLabelsSchema, type PageLabels } from '../models/pageLabels';
import { SpaceLabelsSchema, type SpaceLabels } from '../models/spaceLabels';
import { SpaceContentLabelsSchema, type SpaceContentLabels } from '../models/spaceContentLabels';
import type { GetAttachmentLabels } from '../parameters/getAttachmentLabels';
import type { GetBlogPostLabels } from '../parameters/getBlogPostLabels';
import type { GetCustomContentLabels } from '../parameters/getCustomContentLabels';
import type { GetLabels } from '../parameters/getLabels';
import type { GetPageLabels } from '../parameters/getPageLabels';
import type { GetSpaceLabels } from '../parameters/getSpaceLabels';
import type { GetSpaceContentLabels } from '../parameters/getSpaceContentLabels';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Returns the labels of specific attachment. The number of results is limited by the `limit` parameter and additional
 * results (if available) will be available through the `next` URL present in the `Link` response header.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the parent content of the
 * attachment and its corresponding space. Only labels that the user has permission to view will be returned.
 */
export function getAttachmentLabels(
  client: Client,
  parameters: GetAttachmentLabels,
  options?: RequestOptions,
): PaginatedResponse<AttachmentLabels> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetAttachmentLabels;

      const config: SendRequestOptions<AttachmentLabels> = {
        url: `/wiki/api/v2/attachments/${parameters.id}/labels`,
        method: 'GET',
        useLinkHeader: true,
        searchParams: {
          prefix: parameters.prefix,
          sort: parameters.sort,
          cursor: parameters.cursor,
          limit: parameters.limit,
        },
        schema: AttachmentLabelsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Returns the labels of specific blog post. The number of results is limited by the `limit` parameter and additional
 * results (if available) will be available through the `next` URL present in the `Link` response header.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the blog
 * post and its corresponding space. Only labels that the user has permission to view will be returned.
 */
export function getBlogPostLabels(
  client: Client,
  parameters: GetBlogPostLabels,
  options?: RequestOptions,
): PaginatedResponse<BlogPostLabels> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetBlogPostLabels;

      const config: SendRequestOptions<BlogPostLabels> = {
        url: `/wiki/api/v2/blogposts/${parameters.id}/labels`,
        method: 'GET',
        useLinkHeader: true,
        searchParams: {
          prefix: parameters.prefix,
          sort: parameters.sort,
          cursor: parameters.cursor,
          limit: parameters.limit,
        },
        schema: BlogPostLabelsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Returns the labels for a specific piece of custom content. The number of results is limited by the `limit` parameter
 * and additional results (if available) will be available through the `next` URL present in the `Link` response
 * header.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the custom content and its
 * corresponding space. Only labels that the user has permission to view will be returned.
 */
export function getCustomContentLabels(
  client: Client,
  parameters: GetCustomContentLabels,
  options?: RequestOptions,
): PaginatedResponse<CustomContentLabels> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetCustomContentLabels;

      const config: SendRequestOptions<CustomContentLabels> = {
        url: `/wiki/api/v2/custom-content/${parameters.id}/labels`,
        method: 'GET',
        useLinkHeader: true,
        searchParams: {
          prefix: parameters.prefix,
          sort: parameters.sort,
          cursor: parameters.cursor,
          limit: parameters.limit,
        },
        schema: CustomContentLabelsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Returns all labels. The number of results is limited by the `limit` parameter and additional results (if available)
 * will be available through the `next` URL present in the `Link` response header.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can
 * use' global permission). Only labels that the user has permission to view will be returned.
 */
export function getLabels(client: Client, parameters?: GetLabels, options?: RequestOptions): PaginatedResponse<Labels> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetLabels;

      const config: SendRequestOptions<Labels> = {
        url: '/wiki/api/v2/labels',
        method: 'GET',
        useLinkHeader: true,
        searchParams: {
          'label-id': parameters.labelId,
          prefix: parameters.prefix,
          cursor: parameters.cursor,
          sort: parameters.sort,
          limit: parameters.limit,
        },
        schema: LabelsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Returns the labels of specific page. The number of results is limited by the `limit` parameter and additional results
 * (if available) will be available through the `next` URL present in the `Link` response header.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the page and
 * its corresponding space. Only labels that the user has permission to view will be returned.
 */
export function getPageLabels(
  client: Client,
  parameters: GetPageLabels,
  options?: RequestOptions,
): PaginatedResponse<PageLabels> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetPageLabels;

      const config: SendRequestOptions<PageLabels> = {
        url: `/wiki/api/v2/pages/${parameters.id}/labels`,
        method: 'GET',
        useLinkHeader: true,
        searchParams: {
          prefix: parameters.prefix,
          sort: parameters.sort,
          cursor: parameters.cursor,
          limit: parameters.limit,
        },
        schema: PageLabelsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Returns the labels of specific space. The number of results is limited by the `limit` parameter and additional
 * results (if available) will be available through the `next` URL present in the `Link` response header.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the space. Only labels that
 * the user has permission to view will be returned.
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
        url: `/wiki/api/v2/spaces/${parameters.id}/labels`,
        method: 'GET',
        useLinkHeader: true,
        searchParams: {
          prefix: parameters.prefix,
          sort: parameters.sort,
          cursor: parameters.cursor,
          limit: parameters.limit,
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
 * Returns the labels of space content (pages, blogposts etc). The number of results is limited by the `limit` parameter
 * and additional results (if available) will be available through the `next` URL present in the `Link` response
 * header.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the space. Only labels that
 * the user has permission to view will be returned.
 */
export function getSpaceContentLabels(
  client: Client,
  parameters: GetSpaceContentLabels,
  options?: RequestOptions,
): PaginatedResponse<SpaceContentLabels> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetSpaceContentLabels;

      const config: SendRequestOptions<SpaceContentLabels> = {
        url: `/wiki/api/v2/spaces/${parameters.id}/content/labels`,
        method: 'GET',
        useLinkHeader: true,
        searchParams: {
          prefix: parameters.prefix,
          sort: parameters.sort,
          cursor: parameters.cursor,
          limit: parameters.limit,
        },
        schema: SpaceContentLabelsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}
