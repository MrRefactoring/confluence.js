import { z } from 'zod';
import { RestWebhookSchema } from '../models';

export const UpdateWebhookSchema = z.object(RestWebhookSchema.shape).extend({
  /** The existing webhook id */
  webhookId: z.number(),
});

export type UpdateWebhook = z.input<typeof UpdateWebhookSchema>;
