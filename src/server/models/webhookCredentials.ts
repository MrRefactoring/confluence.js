import { z } from 'zod';
import { apiObject } from '#/core';

export const WebhookCredentialsSchema = apiObject({
  username: z.string().optional(),
  password: z.string().optional(),
});

export type WebhookCredentials = z.infer<typeof WebhookCredentialsSchema>;
