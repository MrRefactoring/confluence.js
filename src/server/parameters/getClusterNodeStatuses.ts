import { z } from 'zod';

export const GetClusterNodeStatusesSchema = z.object({
  /** The limit of the number of node statuses to return, this may be restricted by fixed system limit. */
  limit: z.number().optional(),
  /** The start point of the collection to return. */
  start: z.number().optional(),
});

export type GetClusterNodeStatuses = z.input<typeof GetClusterNodeStatusesSchema>;
