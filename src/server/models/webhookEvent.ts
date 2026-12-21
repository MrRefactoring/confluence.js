import { z } from 'zod';
import { apiObject } from '#/core';

export const WebhookEventSchema = apiObject({
  id: z.string().optional(),
  i18nKey: z.string().optional(),
});

export type WebhookEvent = z.infer<typeof WebhookEventSchema>;
