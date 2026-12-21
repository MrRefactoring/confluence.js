import { z } from 'zod';
import { apiObject } from '#/core';

export const RestWebhookCredentialsSchema = apiObject({
  username: z.string().optional(),
  password: z.string().optional(),
});

export type RestWebhookCredentials = z.infer<typeof RestWebhookCredentialsSchema>;
