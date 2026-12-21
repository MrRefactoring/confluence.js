import type { AddCategory } from '../parameters/addCategory';
import type { RemoveCategory } from '../parameters/removeCategory';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Adds a category the description of a given {@link Space} identified by spaceKey.
 *
 * Example request URI to add space category 'testCategory' to space with space key TEST:
 *
 * `https://example.com/confluence/rest/api/space/TEST/category/testCategory`
 */
export async function addCategory(client: Client, parameters: AddCategory, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/space/${encodeURIComponent(parameters.spaceKey)}/category/${encodeURIComponent(parameters.labelName)}`,
    method: 'POST',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Removes a category from a space, identified by spaceKey.
 *
 * Example request URI: `https://example.com/confluence/rest/api/space/TEST/category/example-category`
 */
export async function removeCategory(
  client: Client,
  parameters: RemoveCategory,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/space/${encodeURIComponent(parameters.spaceKey)}/category/${encodeURIComponent(parameters.categoryName)}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}
