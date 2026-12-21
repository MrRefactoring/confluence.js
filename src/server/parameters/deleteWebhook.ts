import { z } from 'zod';

export const DeleteWebhookSchema = z.object({
  /** The id of the webhook to be deleted. */
  webhookId: z.number(),
});

export type DeleteWebhook = z.input<typeof DeleteWebhookSchema>;
