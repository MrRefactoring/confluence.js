import { z } from 'zod';

export const TestWebhookSchema = z.object({
  /** The url in which to connect to */
  url: z.string(),
});

export type TestWebhook = z.input<typeof TestWebhookSchema>;
