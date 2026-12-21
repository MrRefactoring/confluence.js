import { ContentWatchSchema, type ContentWatch } from '../models/contentWatch';
import { SpaceWatchSchema, type SpaceWatch } from '../models/spaceWatch';
import type { IsWatchingContent } from '../parameters/isWatchingContent';
import type { AddContentWatcher } from '../parameters/addContentWatcher';
import type { RemoveContentWatcher } from '../parameters/removeContentWatcher';
import type { IsWatchingSpace } from '../parameters/isWatchingSpace';
import type { AddSpaceWatch } from '../parameters/addSpaceWatch';
import type { RemoveSpaceWatch } from '../parameters/removeSpaceWatch';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Get information about whether a user is watching a specified content. User is optional. If not specified, currently
 * logged-in user will be used. Otherwise, it can be specified by either user key or username. When a user is specified
 * and is different from the logged-in user, the logged-in user needs to be a Confluence administrator.
 *
 * Example request URI(s):
 *
 * `http://example.com/confluence/rest/api/user/watch/content/131213`
 * `http://example.com/confluence/rest/api/user/watch/content/131213?username=jblogs`
 * `http://example.com/confluence/rest/api/user/watch/content/131213?key=ff8080815a58e24c015a58e263710000`
 */
export async function isWatchingContent(
  client: Client,
  parameters: IsWatchingContent,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/user/watch/content/${encodeURIComponent(parameters.contentId)}`,
    method: 'GET',
    searchParams: {
      key: parameters.key,
      username: parameters.username,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Create a new watcher for the given user and content id. User is optional. If not specified, currently logged-in user
 * will be used. Otherwise, it can be specified by either user key or username. When a user is specified and is
 * different from the logged-in user, the logged-in user needs to be a Confluence administrator.
 *
 * Example request URI(s):
 *
 * `http://example.com/confluence/rest/api/user/watch/content/131213`
 * `http://example.com/confluence/rest/api/user/watch/content/131213?username=jblogs`
 * `http://example.com/confluence/rest/api/user/watch/content/131213?key=ff8080815a58e24c015a58e263710000`
 */
export async function addContentWatcher(
  client: Client,
  parameters: AddContentWatcher,
  options?: RequestOptions,
): Promise<ContentWatch> {
  const config: SendRequestOptions<ContentWatch> = {
    url: `/rest/api/user/watch/content/${encodeURIComponent(parameters.contentId)}`,
    method: 'POST',
    searchParams: {
      key: parameters.key,
      username: parameters.username,
    },
    schema: ContentWatchSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Delete an existing watcher for the given user and content id. User is optional. If not specified, currently logged-in
 * user will be used. Otherwise, it can be specified by either user key or username. When a user is specified and is
 * different from the logged-in user, the logged-in user needs to be a Confluence administrator.
 *
 * Example request URI(s):
 *
 * `http://example.com/confluence/rest/api/user/watch/content/131213`
 * `http://example.com/confluence/rest/api/user/watch/content/131213?username=jblogs`
 * `http://example.com/confluence/rest/api/user/watch/content/131213?key=ff8080815a58e24c015a58e263710000`
 */
export async function removeContentWatcher(
  client: Client,
  parameters: RemoveContentWatcher,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/user/watch/content/${encodeURIComponent(parameters.contentId)}`,
    method: 'DELETE',
    searchParams: {
      key: parameters.key,
      username: parameters.username,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Get information about whether a user is watching a specified space. User is optional. If not specified, currently
 * logged-in user will be used. Otherwise, it can be specified by either user key or username. When a user is specified
 * and is different from the logged-in user, the logged-in user needs to be a Confluence administrator.
 *
 * Example request URI(s):
 *
 * `http://example.com/confluence/rest/api/user/watch/space/SPACEKEY`
 * `http://example.com/confluence/rest/api/user/watch/space/SPACEKEY?username=jblogs`
 * `http://example.com/confluence/rest/api/user/watch/space/SPACEKEY?key=ff8080815a58e24c015a58e263710000`
 * `http://example.com/confluence/rest/api/user/watch/space/SPACEKEY?contentType=blostpost`
 */
export async function isWatchingSpace(
  client: Client,
  parameters: IsWatchingSpace,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/user/watch/space/${encodeURIComponent(parameters.spaceKey)}`,
    method: 'GET',
    searchParams: {
      contentType: parameters.contentType,
      key: parameters.key,
      username: parameters.username,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Create a new watcher for the given user and space key. User is optional. If not specified, currently logged-in user
 * will be used. Otherwise, it can be specified by either user key or username. When a user is specified and is
 * different from the logged-in user, the logged-in user needs to be a Confluence administrator.
 *
 * Example request URI(s):
 *
 * `http://example.com/confluence/rest/api/user/watch/space/SPACEKEY`
 * `http://example.com/confluence/rest/api/user/watch/space/SPACEKEY?username=jblogs`
 * `http://example.com/confluence/rest/api/user/watch/space/SPACEKEY?key=ff8080815a58e24c015a58e263710000`
 * `http://example.com/confluence/rest/api/user/watch/space/SPACEKEY?contentType=blogpost`
 */
export async function addSpaceWatch(
  client: Client,
  parameters: AddSpaceWatch,
  options?: RequestOptions,
): Promise<SpaceWatch> {
  const config: SendRequestOptions<SpaceWatch> = {
    url: `/rest/api/user/watch/space/${encodeURIComponent(parameters.spaceKey)}`,
    method: 'POST',
    searchParams: {
      contentType: parameters.contentType,
      key: parameters.key,
      username: parameters.username,
    },
    schema: SpaceWatchSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Delete an existing watcher for the given user and space key. User is optional. If not specified, currently logged-in
 * user will be used. Otherwise, it can be specified by either user key or username. When a user is specified and is
 * different from the logged-in user, the logged-in user needs to be a Confluence administrator.
 *
 * Example request URI(s):
 *
 * `http://example.com/confluence/rest/api/user/watch/space/SPACEKEY`
 * `http://example.com/confluence/rest/api/user/watch/space/SPACEKEY?username=jblogs`
 * `http://example.com/confluence/rest/api/user/watch/space/SPACEKEY?key=ff8080815a58e24c015a58e263710000`
 * `http://example.com/confluence/rest/api/user/watch/space/SPACEKEY?contentType=blogpost`
 */
export async function removeSpaceWatch(
  client: Client,
  parameters: RemoveSpaceWatch,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/user/watch/space/${encodeURIComponent(parameters.spaceKey)}`,
    method: 'DELETE',
    searchParams: {
      contentType: parameters.contentType,
      key: parameters.key,
      username: parameters.username,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}
