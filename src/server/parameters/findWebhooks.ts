import { z } from 'zod';

export const FindWebhooksSchema = z.object({
  /** The limit of the number of items to return, this may be restricted by fixed system limits. */
  limit: z.number().optional(),
  /** The start point of the collection to return */
  start: z.number().optional(),
  /** List of webhook event ids to filter for */
  event: z.array(z.string()).optional(),
  /** If statistics should be provided for all found webhooks. */
  statistics: z.boolean().optional(),
});

export type FindWebhooks = z.input<typeof FindWebhooksSchema>;
