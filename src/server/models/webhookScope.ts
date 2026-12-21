import { z } from 'zod';
import { apiObject } from '#/core';

export const WebhookScopeSchema = apiObject({
  id: z.string().max(255, 'id must be at most 255 characters').optional(),
  type: z.string().max(255, 'type must be at most 255 characters').optional(),
});

export type WebhookScope = z.infer<typeof WebhookScopeSchema>;
