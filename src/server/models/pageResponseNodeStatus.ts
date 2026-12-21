import { z } from 'zod';
import { apiObject } from '#/core';
import { NodeStatusSchema } from './nodeStatus';
import { PageRequestSchema } from './pageRequest';
import { CursorSchema } from './cursor';

export const PageResponseNodeStatusSchema = apiObject({
  results: z.array(NodeStatusSchema).nullish(),
  totalCount: z.number().optional(),
  pageRequest: PageRequestSchema.nullish(),
  nextCursor: CursorSchema.nullish(),
  prevCursor: CursorSchema.nullish(),
});

export type PageResponseNodeStatus = z.infer<typeof PageResponseNodeStatusSchema>;
