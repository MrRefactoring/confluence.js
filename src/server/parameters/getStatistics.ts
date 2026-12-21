import { z } from 'zod';

export const GetStatisticsSchema = z.object({
  /** Id of the webhook */
  webhookId: z.number(),
  /** The string id of a specific event to retrieve the last invocation for. */
  event: z.string().optional(),
});

export type GetStatistics = z.input<typeof GetStatisticsSchema>;
