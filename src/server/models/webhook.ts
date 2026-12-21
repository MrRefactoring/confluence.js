import { z } from 'zod';
import { apiObject } from '#/core';
import { WebhookScopeSchema } from './webhookScope';
import { WebhookCredentialsSchema } from './webhookCredentials';
import { WebhookEventSchema } from './webhookEvent';

export const WebhookSchema = apiObject({
  name: z.string().optional(),
  id: z.number().optional(),
  scope: WebhookScopeSchema.nullish(),
  active: z.boolean().optional(),
  configuration: z.record(z.string(), z.any()).nullish(),
  url: z.string().optional(),
  credentials: WebhookCredentialsSchema.nullish(),
  events: z.array(WebhookEventSchema).nullish(),
  createdDate: z.coerce.date().optional(),
  updatedDate: z.coerce.date().optional(),
  sslVerificationRequired: z.boolean().optional(),
});

export type Webhook = z.infer<typeof WebhookSchema>;
