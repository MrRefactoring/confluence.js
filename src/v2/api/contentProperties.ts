import { requestPages, type PaginatedResponse } from '#/core/paginatedResponse';
import {
  WhiteboardContentPropertiesSchema,
  type WhiteboardContentProperties,
} from '../models/whiteboardContentProperties';
import { ContentPropertySchema, type ContentProperty } from '../models/contentProperty';
import { DatabaseContentPropertiesSchema, type DatabaseContentProperties } from '../models/databaseContentProperties';
import {
  SmartLinkContentPropertiesSchema,
  type SmartLinkContentProperties,
} from '../models/smartLinkContentProperties';
import { FolderContentPropertiesSchema, type FolderContentProperties } from '../models/folderContentProperties';
import {
  AttachmentContentPropertiesSchema,
  type AttachmentContentProperties,
} from '../models/attachmentContentProperties';
import { BlogpostContentPropertiesSchema, type BlogpostContentProperties } from '../models/blogpostContentProperties';
import {
  CustomContentContentPropertiesSchema,
  type CustomContentContentProperties,
} from '../models/customContentContentProperties';
import { PageContentPropertiesSchema, type PageContentProperties } from '../models/pageContentProperties';
import { CommentContentPropertiesSchema, type CommentContentProperties } from '../models/commentContentProperties';
import type { GetWhiteboardContentProperties } from '../parameters/getWhiteboardContentProperties';
import type { CreateWhiteboardProperty } from '../parameters/createWhiteboardProperty';
import type { GetDatabaseContentProperties } from '../parameters/getDatabaseContentProperties';
import type { CreateDatabaseProperty } from '../parameters/createDatabaseProperty';
import type { GetSmartLinkContentProperties } from '../parameters/getSmartLinkContentProperties';
import type { CreateSmartLinkProperty } from '../parameters/createSmartLinkProperty';
import type { GetFolderContentProperties } from '../parameters/getFolderContentProperties';
import type { CreateFolderProperty } from '../parameters/createFolderProperty';
import type { GetAttachmentContentProperties } from '../parameters/getAttachmentContentProperties';
import type { CreateAttachmentProperty } from '../parameters/createAttachmentProperty';
import type { GetAttachmentContentPropertiesById } from '../parameters/getAttachmentContentPropertiesById';
import type { UpdateAttachmentPropertyById } from '../parameters/updateAttachmentPropertyById';
import type { DeleteAttachmentPropertyById } from '../parameters/deleteAttachmentPropertyById';
import type { GetBlogpostContentProperties } from '../parameters/getBlogpostContentProperties';
import type { CreateBlogpostProperty } from '../parameters/createBlogpostProperty';
import type { GetBlogpostContentPropertiesById } from '../parameters/getBlogpostContentPropertiesById';
import type { UpdateBlogpostPropertyById } from '../parameters/updateBlogpostPropertyById';
import type { DeleteBlogpostPropertyById } from '../parameters/deleteBlogpostPropertyById';
import type { GetCustomContentContentProperties } from '../parameters/getCustomContentContentProperties';
import type { CreateCustomContentProperty } from '../parameters/createCustomContentProperty';
import type { GetCustomContentContentPropertiesById } from '../parameters/getCustomContentContentPropertiesById';
import type { UpdateCustomContentPropertyById } from '../parameters/updateCustomContentPropertyById';
import type { DeleteCustomContentPropertyById } from '../parameters/deleteCustomContentPropertyById';
import type { GetPageContentProperties } from '../parameters/getPageContentProperties';
import type { CreatePageProperty } from '../parameters/createPageProperty';
import type { GetPageContentPropertiesById } from '../parameters/getPageContentPropertiesById';
import type { UpdatePagePropertyById } from '../parameters/updatePagePropertyById';
import type { DeletePagePropertyById } from '../parameters/deletePagePropertyById';
import type { GetWhiteboardContentPropertiesById } from '../parameters/getWhiteboardContentPropertiesById';
import type { UpdateWhiteboardPropertyById } from '../parameters/updateWhiteboardPropertyById';
import type { DeleteWhiteboardPropertyById } from '../parameters/deleteWhiteboardPropertyById';
import type { GetDatabaseContentPropertiesById } from '../parameters/getDatabaseContentPropertiesById';
import type { UpdateDatabasePropertyById } from '../parameters/updateDatabasePropertyById';
import type { DeleteDatabasePropertyById } from '../parameters/deleteDatabasePropertyById';
import type { GetSmartLinkContentPropertiesById } from '../parameters/getSmartLinkContentPropertiesById';
import type { UpdateSmartLinkPropertyById } from '../parameters/updateSmartLinkPropertyById';
import type { DeleteSmartLinkPropertyById } from '../parameters/deleteSmartLinkPropertyById';
import type { GetFolderContentPropertiesById } from '../parameters/getFolderContentPropertiesById';
import type { UpdateFolderPropertyById } from '../parameters/updateFolderPropertyById';
import type { DeleteFolderPropertyById } from '../parameters/deleteFolderPropertyById';
import type { GetCommentContentProperties } from '../parameters/getCommentContentProperties';
import type { CreateCommentProperty } from '../parameters/createCommentProperty';
import type { GetCommentContentPropertiesById } from '../parameters/getCommentContentPropertiesById';
import type { UpdateCommentPropertyById } from '../parameters/updateCommentPropertyById';
import type { DeleteCommentPropertyById } from '../parameters/deleteCommentPropertyById';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Retrieves Content Properties tied to a specified whiteboard.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the whiteboard.
 */
export function getWhiteboardContentProperties(
  client: Client,
  parameters: GetWhiteboardContentProperties,
  options?: RequestOptions,
): PaginatedResponse<WhiteboardContentProperties> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetWhiteboardContentProperties;

      const config: SendRequestOptions<WhiteboardContentProperties> = {
        url: `/wiki/api/v2/whiteboards/${parameters.id}/properties`,
        method: 'GET',
        useLinkHeader: true,
        searchParams: {
          key: parameters.key,
          sort: parameters.sort,
          cursor: parameters.cursor,
          limit: parameters.limit,
        },
        schema: WhiteboardContentPropertiesSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Creates a new content property for a whiteboard.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to update the whiteboard.
 */
export async function createWhiteboardProperty(
  client: Client,
  parameters: CreateWhiteboardProperty,
  options?: RequestOptions,
): Promise<ContentProperty> {
  const config: SendRequestOptions<ContentProperty> = {
    url: `/wiki/api/v2/whiteboards/${parameters.id}/properties`,
    method: 'POST',
    body: {
      key: parameters.key,
      value: parameters.value,
    },
    schema: ContentPropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Retrieves Content Properties tied to a specified database.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the database.
 */
export function getDatabaseContentProperties(
  client: Client,
  parameters: GetDatabaseContentProperties,
  options?: RequestOptions,
): PaginatedResponse<DatabaseContentProperties> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetDatabaseContentProperties;

      const config: SendRequestOptions<DatabaseContentProperties> = {
        url: `/wiki/api/v2/databases/${parameters.id}/properties`,
        method: 'GET',
        useLinkHeader: true,
        searchParams: {
          key: parameters.key,
          sort: parameters.sort,
          cursor: parameters.cursor,
          limit: parameters.limit,
        },
        schema: DatabaseContentPropertiesSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Creates a new content property for a database.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to update the database.
 */
export async function createDatabaseProperty(
  client: Client,
  parameters: CreateDatabaseProperty,
  options?: RequestOptions,
): Promise<ContentProperty> {
  const config: SendRequestOptions<ContentProperty> = {
    url: `/wiki/api/v2/databases/${parameters.id}/properties`,
    method: 'POST',
    body: {
      key: parameters.key,
      value: parameters.value,
    },
    schema: ContentPropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Retrieves Content Properties tied to a specified Smart Link in the content tree.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the Smart Link in the
 * content tree.
 */
export function getSmartLinkContentProperties(
  client: Client,
  parameters: GetSmartLinkContentProperties,
  options?: RequestOptions,
): PaginatedResponse<SmartLinkContentProperties> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetSmartLinkContentProperties;

      const config: SendRequestOptions<SmartLinkContentProperties> = {
        url: `/wiki/api/v2/embeds/${parameters.id}/properties`,
        method: 'GET',
        useLinkHeader: true,
        searchParams: {
          key: parameters.key,
          sort: parameters.sort,
          cursor: parameters.cursor,
          limit: parameters.limit,
        },
        schema: SmartLinkContentPropertiesSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Creates a new content property for a Smart Link in the content tree.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to update the Smart Link in the
 * content tree.
 */
export async function createSmartLinkProperty(
  client: Client,
  parameters: CreateSmartLinkProperty,
  options?: RequestOptions,
): Promise<ContentProperty> {
  const config: SendRequestOptions<ContentProperty> = {
    url: `/wiki/api/v2/embeds/${parameters.id}/properties`,
    method: 'POST',
    body: {
      key: parameters.key,
      value: parameters.value,
    },
    schema: ContentPropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Retrieves Content Properties tied to a specified folder.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the folder.
 */
export function getFolderContentProperties(
  client: Client,
  parameters: GetFolderContentProperties,
  options?: RequestOptions,
): PaginatedResponse<FolderContentProperties> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetFolderContentProperties;

      const config: SendRequestOptions<FolderContentProperties> = {
        url: `/wiki/api/v2/folders/${parameters.id}/properties`,
        method: 'GET',
        useLinkHeader: true,
        searchParams: {
          key: parameters.key,
          sort: parameters.sort,
          cursor: parameters.cursor,
          limit: parameters.limit,
        },
        schema: FolderContentPropertiesSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Creates a new content property for a folder.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to update the folder.
 */
export async function createFolderProperty(
  client: Client,
  parameters: CreateFolderProperty,
  options?: RequestOptions,
): Promise<ContentProperty> {
  const config: SendRequestOptions<ContentProperty> = {
    url: `/wiki/api/v2/folders/${parameters.id}/properties`,
    method: 'POST',
    body: {
      key: parameters.key,
      value: parameters.value,
    },
    schema: ContentPropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Retrieves all Content Properties tied to a specified attachment.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the attachment.
 */
export function getAttachmentContentProperties(
  client: Client,
  parameters: GetAttachmentContentProperties,
  options?: RequestOptions,
): PaginatedResponse<AttachmentContentProperties> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetAttachmentContentProperties;

      const config: SendRequestOptions<AttachmentContentProperties> = {
        url: `/wiki/api/v2/attachments/${parameters.attachmentId}/properties`,
        method: 'GET',
        useLinkHeader: true,
        searchParams: {
          key: parameters.key,
          sort: parameters.sort,
          cursor: parameters.cursor,
          limit: parameters.limit,
        },
        schema: AttachmentContentPropertiesSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Creates a new content property for an attachment.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to update the attachment.
 */
export async function createAttachmentProperty(
  client: Client,
  parameters: CreateAttachmentProperty,
  options?: RequestOptions,
): Promise<ContentProperty> {
  const config: SendRequestOptions<ContentProperty> = {
    url: `/wiki/api/v2/attachments/${parameters.attachmentId}/properties`,
    method: 'POST',
    body: {
      key: parameters.key,
      value: parameters.value,
    },
    schema: ContentPropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Retrieves a specific Content Property by ID that is attached to a specified attachment.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the attachment.
 */
export async function getAttachmentContentPropertiesById(
  client: Client,
  parameters: GetAttachmentContentPropertiesById,
  options?: RequestOptions,
): Promise<ContentProperty> {
  const config: SendRequestOptions<ContentProperty> = {
    url: `/wiki/api/v2/attachments/${parameters.attachmentId}/properties/${parameters.propertyId}`,
    method: 'GET',
    schema: ContentPropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Update a content property for attachment by its id.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the attachment.
 */
export async function updateAttachmentPropertyById(
  client: Client,
  parameters: UpdateAttachmentPropertyById,
  options?: RequestOptions,
): Promise<ContentProperty> {
  const config: SendRequestOptions<ContentProperty> = {
    url: `/wiki/api/v2/attachments/${parameters.attachmentId}/properties/${parameters.propertyId}`,
    method: 'PUT',
    body: {
      key: parameters.key,
      value: parameters.value,
      version: parameters.version,
    },
    schema: ContentPropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes a content property for an attachment by its id.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to attachment the page.
 */
export async function deleteAttachmentPropertyById(
  client: Client,
  parameters: DeleteAttachmentPropertyById,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/wiki/api/v2/attachments/${parameters.attachmentId}/properties/${parameters.propertyId}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Retrieves all Content Properties tied to a specified blog post.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the blog post.
 */
export function getBlogpostContentProperties(
  client: Client,
  parameters: GetBlogpostContentProperties,
  options?: RequestOptions,
): PaginatedResponse<BlogpostContentProperties> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetBlogpostContentProperties;

      const config: SendRequestOptions<BlogpostContentProperties> = {
        url: `/wiki/api/v2/blogposts/${parameters.blogpostId}/properties`,
        method: 'GET',
        useLinkHeader: true,
        searchParams: {
          key: parameters.key,
          sort: parameters.sort,
          cursor: parameters.cursor,
          limit: parameters.limit,
        },
        schema: BlogpostContentPropertiesSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Creates a new property for a blogpost.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to update the blog post.
 */
export async function createBlogpostProperty(
  client: Client,
  parameters: CreateBlogpostProperty,
  options?: RequestOptions,
): Promise<ContentProperty> {
  const config: SendRequestOptions<ContentProperty> = {
    url: `/wiki/api/v2/blogposts/${parameters.blogpostId}/properties`,
    method: 'POST',
    body: {
      key: parameters.key,
      value: parameters.value,
    },
    schema: ContentPropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Retrieves a specific Content Property by ID that is attached to a specified blog post.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the blog post.
 */
export async function getBlogpostContentPropertiesById(
  client: Client,
  parameters: GetBlogpostContentPropertiesById,
  options?: RequestOptions,
): Promise<ContentProperty> {
  const config: SendRequestOptions<ContentProperty> = {
    url: `/wiki/api/v2/blogposts/${parameters.blogpostId}/properties/${parameters.propertyId}`,
    method: 'GET',
    schema: ContentPropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Update a content property for blog post by its id.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the blog post.
 */
export async function updateBlogpostPropertyById(
  client: Client,
  parameters: UpdateBlogpostPropertyById,
  options?: RequestOptions,
): Promise<ContentProperty> {
  const config: SendRequestOptions<ContentProperty> = {
    url: `/wiki/api/v2/blogposts/${parameters.blogpostId}/properties/${parameters.propertyId}`,
    method: 'PUT',
    body: {
      key: parameters.key,
      value: parameters.value,
      version: parameters.version,
    },
    schema: ContentPropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes a content property for a blogpost by its id.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the blog post.
 */
export async function deleteBlogpostPropertyById(
  client: Client,
  parameters: DeleteBlogpostPropertyById,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/wiki/api/v2/blogposts/${parameters.blogpostId}/properties/${parameters.propertyId}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Retrieves Content Properties tied to a specified custom content.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the custom content.
 */
export function getCustomContentContentProperties(
  client: Client,
  parameters: GetCustomContentContentProperties,
  options?: RequestOptions,
): PaginatedResponse<CustomContentContentProperties> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetCustomContentContentProperties;

      const config: SendRequestOptions<CustomContentContentProperties> = {
        url: `/wiki/api/v2/custom-content/${parameters.customContentId}/properties`,
        method: 'GET',
        useLinkHeader: true,
        searchParams: {
          key: parameters.key,
          sort: parameters.sort,
          cursor: parameters.cursor,
          limit: parameters.limit,
        },
        schema: CustomContentContentPropertiesSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Creates a new content property for a piece of custom content.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to update the custom content.
 */
export async function createCustomContentProperty(
  client: Client,
  parameters: CreateCustomContentProperty,
  options?: RequestOptions,
): Promise<ContentProperty> {
  const config: SendRequestOptions<ContentProperty> = {
    url: `/wiki/api/v2/custom-content/${parameters.customContentId}/properties`,
    method: 'POST',
    body: {
      key: parameters.key,
      value: parameters.value,
    },
    schema: ContentPropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Retrieves a specific Content Property by ID that is attached to a specified custom content.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the page.
 */
export async function getCustomContentContentPropertiesById(
  client: Client,
  parameters: GetCustomContentContentPropertiesById,
  options?: RequestOptions,
): Promise<ContentProperty> {
  const config: SendRequestOptions<ContentProperty> = {
    url: `/wiki/api/v2/custom-content/${parameters.customContentId}/properties/${parameters.propertyId}`,
    method: 'GET',
    schema: ContentPropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Update a content property for a piece of custom content by its id.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the custom content.
 */
export async function updateCustomContentPropertyById(
  client: Client,
  parameters: UpdateCustomContentPropertyById,
  options?: RequestOptions,
): Promise<ContentProperty> {
  const config: SendRequestOptions<ContentProperty> = {
    url: `/wiki/api/v2/custom-content/${parameters.customContentId}/properties/${parameters.propertyId}`,
    method: 'PUT',
    body: {
      key: parameters.key,
      value: parameters.value,
      version: parameters.version,
    },
    schema: ContentPropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes a content property for a piece of custom content by its id.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the custom content.
 */
export async function deleteCustomContentPropertyById(
  client: Client,
  parameters: DeleteCustomContentPropertyById,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/wiki/api/v2/custom-content/${parameters.customContentId}/properties/${parameters.propertyId}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Retrieves Content Properties tied to a specified page.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the page.
 */
export function getPageContentProperties(
  client: Client,
  parameters: GetPageContentProperties,
  options?: RequestOptions,
): PaginatedResponse<PageContentProperties> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetPageContentProperties;

      const config: SendRequestOptions<PageContentProperties> = {
        url: `/wiki/api/v2/pages/${parameters.pageId}/properties`,
        method: 'GET',
        useLinkHeader: true,
        searchParams: {
          key: parameters.key,
          sort: parameters.sort,
          cursor: parameters.cursor,
          limit: parameters.limit,
        },
        schema: PageContentPropertiesSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Creates a new content property for a page.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to update the page.
 */
export async function createPageProperty(
  client: Client,
  parameters: CreatePageProperty,
  options?: RequestOptions,
): Promise<ContentProperty> {
  const config: SendRequestOptions<ContentProperty> = {
    url: `/wiki/api/v2/pages/${parameters.pageId}/properties`,
    method: 'POST',
    body: {
      key: parameters.key,
      value: parameters.value,
    },
    schema: ContentPropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Retrieves a specific Content Property by ID that is attached to a specified page.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the page.
 */
export async function getPageContentPropertiesById(
  client: Client,
  parameters: GetPageContentPropertiesById,
  options?: RequestOptions,
): Promise<ContentProperty> {
  const config: SendRequestOptions<ContentProperty> = {
    url: `/wiki/api/v2/pages/${parameters.pageId}/properties/${parameters.propertyId}`,
    method: 'GET',
    schema: ContentPropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Update a content property for a page by its id.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the page.
 */
export async function updatePagePropertyById(
  client: Client,
  parameters: UpdatePagePropertyById,
  options?: RequestOptions,
): Promise<ContentProperty> {
  const config: SendRequestOptions<ContentProperty> = {
    url: `/wiki/api/v2/pages/${parameters.pageId}/properties/${parameters.propertyId}`,
    method: 'PUT',
    body: {
      key: parameters.key,
      value: parameters.value,
      version: parameters.version,
    },
    schema: ContentPropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes a content property for a page by its id.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the page.
 */
export async function deletePagePropertyById(
  client: Client,
  parameters: DeletePagePropertyById,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/wiki/api/v2/pages/${parameters.pageId}/properties/${parameters.propertyId}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Retrieves a specific Content Property by ID that is attached to a specified whiteboard.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the whiteboard.
 */
export async function getWhiteboardContentPropertiesById(
  client: Client,
  parameters: GetWhiteboardContentPropertiesById,
  options?: RequestOptions,
): Promise<ContentProperty> {
  const config: SendRequestOptions<ContentProperty> = {
    url: `/wiki/api/v2/whiteboards/${parameters.whiteboardId}/properties/${parameters.propertyId}`,
    method: 'GET',
    schema: ContentPropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Update a content property for a whiteboard by its id.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the whiteboard.
 */
export async function updateWhiteboardPropertyById(
  client: Client,
  parameters: UpdateWhiteboardPropertyById,
  options?: RequestOptions,
): Promise<ContentProperty> {
  const config: SendRequestOptions<ContentProperty> = {
    url: `/wiki/api/v2/whiteboards/${parameters.whiteboardId}/properties/${parameters.propertyId}`,
    method: 'PUT',
    body: {
      key: parameters.key,
      value: parameters.value,
      version: parameters.version,
    },
    schema: ContentPropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes a content property for a whiteboard by its id.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the whiteboard.
 */
export async function deleteWhiteboardPropertyById(
  client: Client,
  parameters: DeleteWhiteboardPropertyById,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/wiki/api/v2/whiteboards/${parameters.whiteboardId}/properties/${parameters.propertyId}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Retrieves a specific Content Property by ID that is attached to a specified database.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the database.
 */
export async function getDatabaseContentPropertiesById(
  client: Client,
  parameters: GetDatabaseContentPropertiesById,
  options?: RequestOptions,
): Promise<ContentProperty> {
  const config: SendRequestOptions<ContentProperty> = {
    url: `/wiki/api/v2/databases/${parameters.databaseId}/properties/${parameters.propertyId}`,
    method: 'GET',
    schema: ContentPropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Update a content property for a database by its id.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the database.
 */
export async function updateDatabasePropertyById(
  client: Client,
  parameters: UpdateDatabasePropertyById,
  options?: RequestOptions,
): Promise<ContentProperty> {
  const config: SendRequestOptions<ContentProperty> = {
    url: `/wiki/api/v2/databases/${parameters.databaseId}/properties/${parameters.propertyId}`,
    method: 'PUT',
    body: {
      key: parameters.key,
      value: parameters.value,
      version: parameters.version,
    },
    schema: ContentPropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes a content property for a database by its id.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the database.
 */
export async function deleteDatabasePropertyById(
  client: Client,
  parameters: DeleteDatabasePropertyById,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/wiki/api/v2/databases/${parameters.databaseId}/properties/${parameters.propertyId}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Retrieves a specific Content Property by ID that is attached to a specified Smart Link in the content tree.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the Smart Link in the
 * content tree.
 */
export async function getSmartLinkContentPropertiesById(
  client: Client,
  parameters: GetSmartLinkContentPropertiesById,
  options?: RequestOptions,
): Promise<ContentProperty> {
  const config: SendRequestOptions<ContentProperty> = {
    url: `/wiki/api/v2/embeds/${parameters.embedId}/properties/${parameters.propertyId}`,
    method: 'GET',
    schema: ContentPropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Update a content property for a Smart Link in the content tree by its id.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the Smart Link in the
 * content tree.
 */
export async function updateSmartLinkPropertyById(
  client: Client,
  parameters: UpdateSmartLinkPropertyById,
  options?: RequestOptions,
): Promise<ContentProperty> {
  const config: SendRequestOptions<ContentProperty> = {
    url: `/wiki/api/v2/embeds/${parameters.embedId}/properties/${parameters.propertyId}`,
    method: 'PUT',
    body: {
      key: parameters.key,
      value: parameters.value,
      version: parameters.version,
    },
    schema: ContentPropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes a content property for a Smart Link in the content tree by its id.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the Smart Link in the
 * content tree.
 */
export async function deleteSmartLinkPropertyById(
  client: Client,
  parameters: DeleteSmartLinkPropertyById,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/wiki/api/v2/embeds/${parameters.embedId}/properties/${parameters.propertyId}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Retrieves a specific Content Property by ID that is attached to a specified folder.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the folder.
 */
export async function getFolderContentPropertiesById(
  client: Client,
  parameters: GetFolderContentPropertiesById,
  options?: RequestOptions,
): Promise<ContentProperty> {
  const config: SendRequestOptions<ContentProperty> = {
    url: `/wiki/api/v2/folders/${parameters.folderId}/properties/${parameters.propertyId}`,
    method: 'GET',
    schema: ContentPropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Update a content property for a folder by its id.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the folder.
 */
export async function updateFolderPropertyById(
  client: Client,
  parameters: UpdateFolderPropertyById,
  options?: RequestOptions,
): Promise<ContentProperty> {
  const config: SendRequestOptions<ContentProperty> = {
    url: `/wiki/api/v2/folders/${parameters.folderId}/properties/${parameters.propertyId}`,
    method: 'PUT',
    body: {
      key: parameters.key,
      value: parameters.value,
      version: parameters.version,
    },
    schema: ContentPropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes a content property for a folder by its id.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the folder.
 */
export async function deleteFolderPropertyById(
  client: Client,
  parameters: DeleteFolderPropertyById,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/wiki/api/v2/folders/${parameters.folderId}/properties/${parameters.propertyId}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Retrieves Content Properties attached to a specified comment.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the comment.
 */
export function getCommentContentProperties(
  client: Client,
  parameters: GetCommentContentProperties,
  options?: RequestOptions,
): PaginatedResponse<CommentContentProperties> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetCommentContentProperties;

      const config: SendRequestOptions<CommentContentProperties> = {
        url: `/wiki/api/v2/comments/${parameters.commentId}/properties`,
        method: 'GET',
        useLinkHeader: true,
        searchParams: {
          key: parameters.key,
          sort: parameters.sort,
          cursor: parameters.cursor,
          limit: parameters.limit,
        },
        schema: CommentContentPropertiesSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Creates a new content property for a comment.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to update the comment.
 */
export async function createCommentProperty(
  client: Client,
  parameters: CreateCommentProperty,
  options?: RequestOptions,
): Promise<ContentProperty> {
  const config: SendRequestOptions<ContentProperty> = {
    url: `/wiki/api/v2/comments/${parameters.commentId}/properties`,
    method: 'POST',
    body: {
      key: parameters.key,
      value: parameters.value,
    },
    schema: ContentPropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Retrieves a specific Content Property by ID that is attached to a specified comment.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the comment.
 */
export async function getCommentContentPropertiesById(
  client: Client,
  parameters: GetCommentContentPropertiesById,
  options?: RequestOptions,
): Promise<ContentProperty> {
  const config: SendRequestOptions<ContentProperty> = {
    url: `/wiki/api/v2/comments/${parameters.commentId}/properties/${parameters.propertyId}`,
    method: 'GET',
    schema: ContentPropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Update a content property for a comment by its id.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the comment.
 */
export async function updateCommentPropertyById(
  client: Client,
  parameters: UpdateCommentPropertyById,
  options?: RequestOptions,
): Promise<ContentProperty> {
  const config: SendRequestOptions<ContentProperty> = {
    url: `/wiki/api/v2/comments/${parameters.commentId}/properties/${parameters.propertyId}`,
    method: 'PUT',
    body: {
      key: parameters.key,
      value: parameters.value,
      version: parameters.version,
    },
    schema: ContentPropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes a content property for a comment by its id.
 *
 * **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the comment.
 */
export async function deleteCommentPropertyById(
  client: Client,
  parameters: DeleteCommentPropertyById,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/wiki/api/v2/comments/${parameters.commentId}/properties/${parameters.propertyId}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}
