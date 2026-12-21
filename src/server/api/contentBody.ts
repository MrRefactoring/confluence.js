import { ContentBodySchema, type ContentBody } from '../models/contentBody';
import type { ConvertContentBody } from '../parameters/convertContentBody';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Converts between content body representations. Not all representations can be converted to/from other formats.
 * Supported conversions:
 *
 * - `storage -> view,export_view,styled_view,editor`
 * - `editor -> storage`
 * - `view -> None`
 * - `export_view -> None`
 * - `styled_view -> None`
 *
 * Example request URI(s):
 *
 * - `http://example.com/confluence/rest/api/contentbody/convert/view`
 */
export async function convertContentBody(
  client: Client,
  parameters: ConvertContentBody,
  options?: RequestOptions,
): Promise<ContentBody> {
  const config: SendRequestOptions<ContentBody> = {
    url: `/rest/api/contentbody/convert/${encodeURIComponent(parameters.to)}`,
    method: 'POST',
    searchParams: {
      expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
    },
    body: {
      _links: parameters._links,
      _expandable: parameters._expandable,
      representation: parameters.representation,
      value: parameters.value,
      webresource: parameters.webresource,
      content: parameters.content,
      contentRef: parameters.contentRef,
    },
    schema: ContentBodySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}
