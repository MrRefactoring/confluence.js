import { requestPages, type PaginatedResponse } from '#/core/paginatedResponse';
import { AttachmentVersionsSchema, type AttachmentVersions } from '../models/attachmentVersions';
import { BlogPostVersionsSchema, type BlogPostVersions } from '../models/blogPostVersions';
import { PageVersionsSchema, type PageVersions } from '../models/pageVersions';
import { FooterCommentVersionsSchema, type FooterCommentVersions } from '../models/footerCommentVersions';
import { InlineCommentVersionsSchema, type InlineCommentVersions } from '../models/inlineCommentVersions';
import { DetailedVersionSchema, type DetailedVersion } from '../models/detailedVersion';
import { CustomContentVersionsSchema, type CustomContentVersions } from '../models/customContentVersions';
import type { GetAttachmentVersions } from '../parameters/getAttachmentVersions';
import type { GetBlogPostVersions } from '../parameters/getBlogPostVersions';
import type { GetPageVersions } from '../parameters/getPageVersions';
import type { GetFooterCommentVersions } from '../parameters/getFooterCommentVersions';
import type { GetInlineCommentVersions } from '../parameters/getInlineCommentVersions';
import type { GetAttachmentVersionDetails } from '../parameters/getAttachmentVersionDetails';
import type { GetBlogPostVersionDetails } from '../parameters/getBlogPostVersionDetails';
import type { GetPageVersionDetails } from '../parameters/getPageVersionDetails';
import type { GetCustomContentVersions } from '../parameters/getCustomContentVersions';
import type { GetCustomContentVersionDetails } from '../parameters/getCustomContentVersionDetails';
import type { GetFooterCommentVersionDetails } from '../parameters/getFooterCommentVersionDetails';
import type { GetInlineCommentVersionDetails } from '../parameters/getInlineCommentVersionDetails';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Returns the versions of specific attachment.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the attachment and its
 * corresponding space.
 */
export function getAttachmentVersions(
  client: Client,
  parameters: GetAttachmentVersions,
  options?: RequestOptions,
): PaginatedResponse<AttachmentVersions> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetAttachmentVersions;

      const config: SendRequestOptions<AttachmentVersions> = {
        url: `/wiki/api/v2/attachments/${parameters.id}/versions`,
        method: 'GET',
        useLinkHeader: true,
        searchParams: {
          cursor: parameters.cursor,
          limit: parameters.limit,
          sort: parameters.sort,
        },
        schema: AttachmentVersionsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Returns the versions of specific blog post.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the blog post and its
 * corresponding space.
 */
export function getBlogPostVersions(
  client: Client,
  parameters: GetBlogPostVersions,
  options?: RequestOptions,
): PaginatedResponse<BlogPostVersions> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetBlogPostVersions;

      const config: SendRequestOptions<BlogPostVersions> = {
        url: `/wiki/api/v2/blogposts/${parameters.id}/versions`,
        method: 'GET',
        useLinkHeader: true,
        searchParams: {
          'body-format': parameters.bodyFormat,
          cursor: parameters.cursor,
          limit: parameters.limit,
          sort: parameters.sort,
        },
        schema: BlogPostVersionsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Returns the versions of specific page.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the page and its
 * corresponding space.
 */
export function getPageVersions(
  client: Client,
  parameters: GetPageVersions,
  options?: RequestOptions,
): PaginatedResponse<PageVersions> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetPageVersions;

      const config: SendRequestOptions<PageVersions> = {
        url: `/wiki/api/v2/pages/${parameters.id}/versions`,
        method: 'GET',
        useLinkHeader: true,
        searchParams: {
          'body-format': parameters.bodyFormat,
          cursor: parameters.cursor,
          limit: parameters.limit,
          sort: parameters.sort,
        },
        schema: PageVersionsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Retrieves the versions of the specified footer comment.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the page or
 * blog post and its corresponding space.
 */
export function getFooterCommentVersions(
  client: Client,
  parameters: GetFooterCommentVersions,
  options?: RequestOptions,
): PaginatedResponse<FooterCommentVersions> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetFooterCommentVersions;

      const config: SendRequestOptions<FooterCommentVersions> = {
        url: `/wiki/api/v2/footer-comments/${parameters.id}/versions`,
        method: 'GET',
        useLinkHeader: true,
        searchParams: {
          'body-format': parameters.bodyFormat,
          cursor: parameters.cursor,
          limit: parameters.limit,
          sort: parameters.sort,
        },
        schema: FooterCommentVersionsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Retrieves the versions of the specified inline comment.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the page or
 * blog post and its corresponding space.
 */
export function getInlineCommentVersions(
  client: Client,
  parameters: GetInlineCommentVersions,
  options?: RequestOptions,
): PaginatedResponse<InlineCommentVersions> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetInlineCommentVersions;

      const config: SendRequestOptions<InlineCommentVersions> = {
        url: `/wiki/api/v2/inline-comments/${parameters.id}/versions`,
        method: 'GET',
        useLinkHeader: true,
        searchParams: {
          'body-format': parameters.bodyFormat,
          cursor: parameters.cursor,
          limit: parameters.limit,
          sort: parameters.sort,
        },
        schema: InlineCommentVersionsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Retrieves version details for the specified attachment and version number.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the attachment.
 */
export async function getAttachmentVersionDetails(
  client: Client,
  parameters: GetAttachmentVersionDetails,
  options?: RequestOptions,
): Promise<DetailedVersion> {
  const config: SendRequestOptions<DetailedVersion> = {
    url: `/wiki/api/v2/attachments/${parameters.attachmentId}/versions/${parameters.versionNumber}`,
    method: 'GET',
    schema: DetailedVersionSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Retrieves version details for the specified blog post and version number.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the blog post.
 */
export async function getBlogPostVersionDetails(
  client: Client,
  parameters: GetBlogPostVersionDetails,
  options?: RequestOptions,
): Promise<DetailedVersion> {
  const config: SendRequestOptions<DetailedVersion> = {
    url: `/wiki/api/v2/blogposts/${parameters.blogpostId}/versions/${parameters.versionNumber}`,
    method: 'GET',
    schema: DetailedVersionSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Retrieves version details for the specified page and version number.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the page.
 */
export async function getPageVersionDetails(
  client: Client,
  parameters: GetPageVersionDetails,
  options?: RequestOptions,
): Promise<DetailedVersion> {
  const config: SendRequestOptions<DetailedVersion> = {
    url: `/wiki/api/v2/pages/${parameters.pageId}/versions/${parameters.versionNumber}`,
    method: 'GET',
    schema: DetailedVersionSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns the versions of specific custom content.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the custom content and its
 * corresponding page and space.
 */
export function getCustomContentVersions(
  client: Client,
  parameters: GetCustomContentVersions,
  options?: RequestOptions,
): PaginatedResponse<CustomContentVersions> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetCustomContentVersions;

      const config: SendRequestOptions<CustomContentVersions> = {
        url: `/wiki/api/v2/custom-content/${parameters.customContentId}/versions`,
        method: 'GET',
        useLinkHeader: true,
        searchParams: {
          'body-format': parameters.bodyFormat,
          cursor: parameters.cursor,
          limit: parameters.limit,
          sort: parameters.sort,
        },
        schema: CustomContentVersionsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Retrieves version details for the specified custom content and version number.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the page.
 */
export async function getCustomContentVersionDetails(
  client: Client,
  parameters: GetCustomContentVersionDetails,
  options?: RequestOptions,
): Promise<DetailedVersion> {
  const config: SendRequestOptions<DetailedVersion> = {
    url: `/wiki/api/v2/custom-content/${parameters.customContentId}/versions/${parameters.versionNumber}`,
    method: 'GET',
    schema: DetailedVersionSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Retrieves version details for the specified footer comment version.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the page or
 * blog post and its corresponding space.
 */
export async function getFooterCommentVersionDetails(
  client: Client,
  parameters: GetFooterCommentVersionDetails,
  options?: RequestOptions,
): Promise<DetailedVersion> {
  const config: SendRequestOptions<DetailedVersion> = {
    url: `/wiki/api/v2/footer-comments/${parameters.id}/versions/${parameters.versionNumber}`,
    method: 'GET',
    schema: DetailedVersionSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Retrieves version details for the specified inline comment version.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the page or
 * blog post and its corresponding space.
 */
export async function getInlineCommentVersionDetails(
  client: Client,
  parameters: GetInlineCommentVersionDetails,
  options?: RequestOptions,
): Promise<DetailedVersion> {
  const config: SendRequestOptions<DetailedVersion> = {
    url: `/wiki/api/v2/inline-comments/${parameters.id}/versions/${parameters.versionNumber}`,
    method: 'GET',
    schema: DetailedVersionSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}
