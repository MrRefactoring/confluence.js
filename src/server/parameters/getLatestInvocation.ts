import { z } from 'zod';

export const GetLatestInvocationSchema = z.object({
  /** Id of the webhook */
  webhookId: z.number(),
  /** The outcome to filter for. Can be SUCCESS, FAILURE, ERROR. None specified means that the all will be considered. */
  outcomes: z.string().optional(),
  /** The string id of a specific event to retrieve the last invocation for. */
  event: z.string().optional(),
  outcome: z.array(z.string()).optional(),
});

export type GetLatestInvocation = z.input<typeof GetLatestInvocationSchema>;
