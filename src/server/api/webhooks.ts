import { requestPages, type PaginatedResponse } from '#/core/paginatedResponse';
import { FindWebhooksSchema, type FindWebhooks } from '../models/findWebhooks';
import { WebhookSchema, type Webhook } from '../models/webhook';
import { RestWebhookSchema, type RestWebhook } from '../models/restWebhook';
import { DetailedInvocationSchema, type DetailedInvocation } from '../models/detailedInvocation';
import { RestInvocationHistorySchema, type RestInvocationHistory } from '../models/restInvocationHistory';
import type { FindWebhooks as FindWebhooksParameters } from '../parameters/findWebhooks';
import type { CreateWebhook } from '../parameters/createWebhook';
import type { GetWebhook } from '../parameters/getWebhook';
import type { UpdateWebhook } from '../parameters/updateWebhook';
import type { DeleteWebhook } from '../parameters/deleteWebhook';
import type { GetLatestInvocation } from '../parameters/getLatestInvocation';
import type { GetStatistics } from '../parameters/getStatistics';
import type { GetStatisticsSummary } from '../parameters/getStatisticsSummary';
import type { TestWebhook } from '../parameters/testWebhook';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/** Find webhooks. The authenticated user must be an administrator to call this resource. */
export function findWebhooks(
  client: Client,
  parameters?: FindWebhooksParameters,
  options?: RequestOptions,
): PaginatedResponse<FindWebhooks> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as FindWebhooksParameters;

      const config: SendRequestOptions<FindWebhooks> = {
        url: '/rest/api/webhooks',
        method: 'GET',
        searchParams: {
          limit: parameters.limit,
          start: parameters.start,
          event: parameters.event,
          statistics: parameters.statistics,
        },
        schema: FindWebhooksSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/** Create a webhook via the URL. The authenticated user must be an administrator to call this resource. */
export async function createWebhook(
  client: Client,
  parameters: CreateWebhook,
  options?: RequestOptions,
): Promise<Webhook> {
  const config: SendRequestOptions<Webhook> = {
    url: '/rest/api/webhooks',
    method: 'POST',
    body: {
      name: parameters.name,
      configuration: parameters.configuration,
      url: parameters.url,
      credentials: parameters.credentials,
      events: parameters.events,
      scopeType: parameters.scopeType,
      active: parameters.active,
      sslVerificationRequired: parameters.sslVerificationRequired,
      statistics: parameters.statistics,
    },
    schema: WebhookSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Get a webhook by id. The authenticated user must be an administrator to call this resource. */
export async function getWebhook(
  client: Client,
  parameters: GetWebhook,
  options?: RequestOptions,
): Promise<RestWebhook> {
  const config: SendRequestOptions<RestWebhook> = {
    url: `/rest/api/webhooks/${encodeURIComponent(parameters.webhookId)}`,
    method: 'GET',
    searchParams: {
      statistics: parameters.statistics,
    },
    schema: RestWebhookSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Update an existing webhook. The authenticated user must be an administrator to call this resource. */
export async function updateWebhook(
  client: Client,
  parameters: UpdateWebhook,
  options?: RequestOptions,
): Promise<RestWebhook> {
  const config: SendRequestOptions<RestWebhook> = {
    url: `/rest/api/webhooks/${encodeURIComponent(parameters.webhookId)}`,
    method: 'PUT',
    body: {
      name: parameters.name,
      configuration: parameters.configuration,
      url: parameters.url,
      credentials: parameters.credentials,
      events: parameters.events,
      scopeType: parameters.scopeType,
      active: parameters.active,
      sslVerificationRequired: parameters.sslVerificationRequired,
      statistics: parameters.statistics,
    },
    schema: RestWebhookSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Delete a webhook via the URL. The authenticated user must be an administrator to call this resource. */
export async function deleteWebhook(
  client: Client,
  parameters: DeleteWebhook,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/webhooks/${encodeURIComponent(parameters.webhookId)}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Get the latest invocations for a specific webhook. The authenticated user must be an administrator to call this
 * resource.
 */
export async function getLatestInvocation(
  client: Client,
  parameters: GetLatestInvocation,
  options?: RequestOptions,
): Promise<DetailedInvocation> {
  const config: SendRequestOptions<DetailedInvocation> = {
    url: `/rest/api/webhooks/${encodeURIComponent(parameters.webhookId)}/latest`,
    method: 'GET',
    searchParams: {
      outcomes: parameters.outcomes,
      event: parameters.event,
      outcome: parameters.outcome,
    },
    schema: DetailedInvocationSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Get the statistics for a specific webhook. The authenticated user must be an administrator to call this resource. */
export async function getStatistics(
  client: Client,
  parameters: GetStatistics,
  options?: RequestOptions,
): Promise<RestInvocationHistory> {
  const config: SendRequestOptions<RestInvocationHistory> = {
    url: `/rest/api/webhooks/${encodeURIComponent(parameters.webhookId)}/statistics`,
    method: 'GET',
    searchParams: {
      event: parameters.event,
    },
    schema: RestInvocationHistorySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Get the statistics summary for a specific webhook. The authenticated user must be an administrator to call this
 * resource.
 */
export async function getStatisticsSummary(
  client: Client,
  parameters: GetStatisticsSummary,
  options?: RequestOptions,
): Promise<RestInvocationHistory> {
  const config: SendRequestOptions<RestInvocationHistory> = {
    url: `/rest/api/webhooks/${encodeURIComponent(parameters.webhookId)}/statistics/summary`,
    method: 'GET',
    schema: RestInvocationHistorySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Test connectivity to a specific endpoint. The authenticated user must be an administrator to call this resource. */
export async function testWebhook(client: Client, parameters: TestWebhook, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: '/rest/api/webhooks/test',
    method: 'POST',
    searchParams: {
      url: parameters.url,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}
