import { z } from 'zod';

export const GetStatisticsSummarySchema = z.object({
  /** Id of the webhook */
  webhookId: z.number(),
});

export type GetStatisticsSummary = z.input<typeof GetStatisticsSummarySchema>;
