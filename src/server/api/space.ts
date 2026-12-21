import { requestPages, type PaginatedResponse } from '#/core/paginatedResponse';
import { SpaceContentSchema, type SpaceContent } from '../models/spaceContent';
import { SpaceTrashSchema, type SpaceTrash } from '../models/spaceTrash';
import { SpaceContentByTypeSchema, type SpaceContentByType } from '../models/spaceContentByType';
import { SpaceSchema, type Space } from '../models/space';
import { SpacesSchema, type Spaces } from '../models/spaces';
import { LongTaskSubmissionSchema, type LongTaskSubmission } from '../models/longTaskSubmission';
import type { ArchiveSpace } from '../parameters/archiveSpace';
import type { GetSpaceContent } from '../parameters/getSpaceContent';
import type { GetSpaceTrash } from '../parameters/getSpaceTrash';
import type { EmptySpaceTrash } from '../parameters/emptySpaceTrash';
import type { GetSpaceContentByType } from '../parameters/getSpaceContentByType';
import type { CreateCurrentUserPersonalSpace } from '../parameters/createCurrentUserPersonalSpace';
import type { CreatePrivateSpace } from '../parameters/createPrivateSpace';
import type { GetSpaces } from '../parameters/getSpaces';
import type { CreateSpace } from '../parameters/createSpace';
import type { GetSpace } from '../parameters/getSpace';
import type { UpdateSpace } from '../parameters/updateSpace';
import type { DeleteSpace } from '../parameters/deleteSpace';
import type { RestoreSpace } from '../parameters/restoreSpace';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Archive the given Space identified by spaceKey. This method is idempotent i.e., if the Space is already archived then
 * no action will be taken.
 */
export async function archiveSpace(client: Client, parameters: ArchiveSpace, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/space/${encodeURIComponent(parameters.spaceKey)}/archive`,
    method: 'PUT',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns the content in this given space.
 *
 * Example request URI:
 *
 * `http://example.com/confluence/rest/api/space/TEST/content?expand=history`
 */
export function getSpaceContent(
  client: Client,
  parameters: GetSpaceContent,
  options?: RequestOptions,
): PaginatedResponse<SpaceContent> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetSpaceContent;

      const config: SendRequestOptions<SpaceContent> = {
        url: `/rest/api/space/${encodeURIComponent(parameters.spaceKey)}/content`,
        method: 'GET',
        searchParams: {
          expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
          depth: parameters.depth,
          limit: parameters.limit,
          start: parameters.start,
        },
        schema: SpaceContentSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Returns the trash contents in this given space.
 *
 * Example request URI:
 *
 * `http://example.com/confluence/rest/api/space/TEST/trash?limit=100&cursor=content:false:612345`
 */
export function getSpaceTrash(
  client: Client,
  parameters: GetSpaceTrash,
  options?: RequestOptions,
): PaginatedResponse<SpaceTrash> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetSpaceTrash;

      const config: SendRequestOptions<SpaceTrash> = {
        url: `/rest/api/space/${encodeURIComponent(parameters.spaceKey)}/trash`,
        method: 'GET',
        searchParams: {
          cursor: parameters.cursor,
          expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
          limit: parameters.limit,
        },
        schema: SpaceTrashSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Remove all content from the trash in the given space, deleting them permanently.Example request URI:
 *
 * `http://example.com/confluence/rest/api/space/TEST/trash`
 */
export async function emptySpaceTrash(
  client: Client,
  parameters: EmptySpaceTrash,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/space/${encodeURIComponent(parameters.spaceKey)}/trash`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns the content in this given space with the given type.
 *
 * Example request URI:
 *
 * `http://example.com/confluence/rest/api/space/TEST/content/page?expand=history`
 */
export function getSpaceContentByType(
  client: Client,
  parameters: GetSpaceContentByType,
  options?: RequestOptions,
): PaginatedResponse<SpaceContentByType> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetSpaceContentByType;

      const config: SendRequestOptions<SpaceContentByType> = {
        url: `/rest/api/space/${encodeURIComponent(parameters.spaceKey)}/content/${encodeURIComponent(parameters.type)}`,
        method: 'GET',
        searchParams: {
          expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
          depth: parameters.depth,
          limit: parameters.limit,
          start: parameters.start,
        },
        schema: SpaceContentByTypeSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Creates a personal space for self.
 *
 * Example request URI:
 *
 * `http://example.com/confluence/rest/api/space/personal`
 */
export async function createCurrentUserPersonalSpace(
  client: Client,
  parameters: CreateCurrentUserPersonalSpace,
  options?: RequestOptions,
): Promise<Space> {
  const config: SendRequestOptions<Space> = {
    url: '/rest/api/space/personal',
    method: 'POST',
    body: {
      description: parameters.description,
      isPrivate: parameters.isPrivate,
      private: parameters.private,
    },
    schema: SpaceSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Creates a new private Space, viewable only by its creator. The incoming Space does not include an id, but must
 * include a Key and Name, and should include a Description.
 */
export async function createPrivateSpace(
  client: Client,
  parameters: CreatePrivateSpace,
  options?: RequestOptions,
): Promise<Space> {
  const config: SendRequestOptions<Space> = {
    url: '/rest/api/space/_private',
    method: 'POST',
    body: {
      id: parameters.id,
      key: parameters.key,
      name: parameters.name,
      status: parameters.status,
      icon: parameters.icon,
      description: parameters.description,
      homepage: parameters.homepage,
      links: parameters.links,
      type: parameters.type,
      creator: parameters.creator,
      creationDate: parameters.creationDate,
      lastModifier: parameters.lastModifier,
      lastModificationDate: parameters.lastModificationDate,
      metadata: parameters.metadata,
      retentionPolicy: parameters.retentionPolicy,
      permissions: parameters.permissions,
      _links: parameters._links,
      _expandable: parameters._expandable,
    },
    schema: SpaceSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns information about a number of spaces.
 *
 * Example request URI(s):
 *
 * `http://example.com/confluence/rest/api/space?spaceKey=TST&spaceKey=ds`
 */
export function getSpaces(client: Client, parameters?: GetSpaces, options?: RequestOptions): PaginatedResponse<Spaces> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetSpaces;

      const config: SendRequestOptions<Spaces> = {
        url: '/rest/api/space',
        method: 'GET',
        searchParams: {
          spaceKeySingle: parameters.spaceKeySingle,
          start: parameters.start,
          label: parameters.label,
          favourite: parameters.favourite,
          type: parameters.type,
          spaceKey: parameters.spaceKey,
          spaceId: parameters.spaceId,
          xoauth_requestor_id: parameters.xoauthRequestorId,
          expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
          hasRetentionPolicy: parameters.hasRetentionPolicy,
          limit: parameters.limit,
          spaceKeys: parameters.spaceKeys,
          contentLabel: parameters.contentLabel,
          spaceIds: parameters.spaceIds,
          status: parameters.status,
        },
        schema: SpacesSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Creates a new Space. The incoming Space does not include an id, but must include a Key and Name, and should include a
 * Description.
 */
export async function createSpace(client: Client, parameters: CreateSpace, options?: RequestOptions): Promise<Space> {
  const config: SendRequestOptions<Space> = {
    url: '/rest/api/space',
    method: 'POST',
    body: {
      id: parameters.id,
      key: parameters.key,
      name: parameters.name,
      status: parameters.status,
      icon: parameters.icon,
      description: parameters.description,
      homepage: parameters.homepage,
      links: parameters.links,
      type: parameters.type,
      creator: parameters.creator,
      creationDate: parameters.creationDate,
      lastModifier: parameters.lastModifier,
      lastModificationDate: parameters.lastModificationDate,
      metadata: parameters.metadata,
      retentionPolicy: parameters.retentionPolicy,
      permissions: parameters.permissions,
      _links: parameters._links,
      _expandable: parameters._expandable,
    },
    schema: SpaceSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns information about a space.
 *
 * Example request URI:
 *
 * `http://example.com/confluence/rest/api/space/TST?expand=description`
 */
export async function getSpace(client: Client, parameters: GetSpace, options?: RequestOptions): Promise<Space> {
  const config: SendRequestOptions<Space> = {
    url: `/rest/api/space/${encodeURIComponent(parameters.spaceKey)}`,
    method: 'GET',
    searchParams: {
      xoauth_requestor_id: parameters.xoauthRequestorId,
      expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
    },
    schema: SpaceSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Updates a Space. The incoming Space must include a Key and Name, and should include a Description */
export async function updateSpace(client: Client, parameters: UpdateSpace, options?: RequestOptions): Promise<Space> {
  const config: SendRequestOptions<Space> = {
    url: `/rest/api/space/${encodeURIComponent(parameters.spaceKey)}`,
    method: 'PUT',
    body: {
      id: parameters.id,
      key: parameters.key,
      name: parameters.name,
      status: parameters.status,
      icon: parameters.icon,
      description: parameters.description,
      homepage: parameters.homepage,
      links: parameters.links,
      type: parameters.type,
      creator: parameters.creator,
      creationDate: parameters.creationDate,
      lastModifier: parameters.lastModifier,
      lastModificationDate: parameters.lastModificationDate,
      metadata: parameters.metadata,
      retentionPolicy: parameters.retentionPolicy,
      permissions: parameters.permissions,
      _links: parameters._links,
      _expandable: parameters._expandable,
    },
    schema: SpaceSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes a Space. The space is deleted in a long running task, so the space cannot be considered deleted when this
 * resource returns. Clients can follow the status link in the response and poll it until the task completes.
 */
export async function deleteSpace(
  client: Client,
  parameters: DeleteSpace,
  options?: RequestOptions,
): Promise<LongTaskSubmission> {
  const config: SendRequestOptions<LongTaskSubmission> = {
    url: `/rest/api/space/${encodeURIComponent(parameters.spaceKey)}`,
    method: 'DELETE',
    schema: LongTaskSubmissionSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Restore the given Space identified by spaceKey. This method is idempotent i.e., if the Space is already restored then
 * no action will be taken.
 */
export async function restoreSpace(client: Client, parameters: RestoreSpace, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/space/${encodeURIComponent(parameters.spaceKey)}/restore`,
    method: 'PUT',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}
