import { z } from 'zod';
import { apiObject } from '#/core';
import { NodeStatusSchema } from './nodeStatus';

export const ClusterNodeStatusesSchema = apiObject({
  results: z.array(NodeStatusSchema).optional(),
  totalCount: z.number().optional(),
  start: z.number().optional(),
  limit: z.number().optional(),
  size: z.number().optional(),
  _links: apiObject({
    base: z.string().optional(),
    context: z.string().optional(),
    self: z.string().optional(),
    next: z.string().optional(),
    prev: z.string().optional(),
  }).optional(),
});

export type ClusterNodeStatuses = z.infer<typeof ClusterNodeStatusesSchema>;
