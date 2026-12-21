import { z } from 'zod';
import { apiObject } from '#/core';

export const NodeStatusSchema = apiObject({
  nodeId: z.number().optional(),
  jvmStats: z.record(z.string(), z.any()).nullish(),
  props: z.record(z.string(), z.any()).nullish(),
  buildStats: z.record(z.string(), z.any()).nullish(),
});

export type NodeStatus = z.infer<typeof NodeStatusSchema>;
