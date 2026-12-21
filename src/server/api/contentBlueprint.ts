import { ContentSchema, type Content } from '../models/content';
import type { PublishLegacyDraft } from '../parameters/publishLegacyDraft';
import type { PublishSharedDraft } from '../parameters/publishSharedDraft';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/** Publishes a legacy draft of a Content created from a ContentBlueprint. */
export async function publishLegacyDraft(
  client: Client,
  parameters: PublishLegacyDraft,
  options?: RequestOptions,
): Promise<Content> {
  const config: SendRequestOptions<Content> = {
    url: `/rest/api/content/blueprint/instance/${encodeURIComponent(parameters.draftId)}`,
    method: 'POST',
    searchParams: {
      expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
      status: parameters.status,
    },
    body: parameters.body,
    schema: ContentSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Publishes a shared draft of a Content created from a ContentBlueprint. */
export async function publishSharedDraft(
  client: Client,
  parameters: PublishSharedDraft,
  options?: RequestOptions,
): Promise<Content> {
  const config: SendRequestOptions<Content> = {
    url: `/rest/api/content/blueprint/instance/${encodeURIComponent(parameters.draftId)}`,
    method: 'PUT',
    searchParams: {
      expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
      status: parameters.status,
    },
    body: parameters.body,
    schema: ContentSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}
