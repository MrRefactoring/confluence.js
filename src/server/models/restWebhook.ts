import { z } from 'zod';
import { apiObject } from '#/core';
import { RestWebhookCredentialsSchema } from './restWebhookCredentials';

export const RestWebhookSchema = apiObject({
  name: z.string().optional(),
  configuration: z.record(z.string(), z.any()).nullish(),
  url: z.string().optional(),
  credentials: RestWebhookCredentialsSchema.nullish(),
  events: z.array(z.string()).nullish(),
  scopeType: z.string().optional(),
  active: z.boolean().optional(),
  sslVerificationRequired: z.boolean().optional(),
  statistics: z.record(z.string(), z.any()).nullish(),
});

export type RestWebhook = z.infer<typeof RestWebhookSchema>;
