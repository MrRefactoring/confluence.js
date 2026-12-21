import { z } from 'zod';

export const GetRelevantViewRestrictionsSchema = z.object({
  /** A comma separated list of properties to expand on the content properties. Default value: relevantViewRestrictions */
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  /** Pagination limit, Max 50 per page */
  limit: z.number().optional(),
  /** Pagination start. */
  start: z.number().optional(),
  id: z.string(),
});

export type GetRelevantViewRestrictions = z.input<typeof GetRelevantViewRestrictionsSchema>;
