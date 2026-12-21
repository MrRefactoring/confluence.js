import { z } from 'zod';
import { apiObject } from '#/core';
import { PageRequestSchema } from './pageRequest';
import { NodeStatusSchema } from './nodeStatus';
import { CursorSchema } from './cursor';
import { PageResponseNodeStatusSchema } from './pageResponseNodeStatus';

export const RestListNodeStatusSchema = apiObject({
  pageRequest: PageRequestSchema.nullish(),
  results: z.array(NodeStatusSchema).nullish(),
  nextCursor: CursorSchema.nullish(),
  prevCursor: CursorSchema.nullish(),
  pageResponse: PageResponseNodeStatusSchema.nullish(),
  totalCount: z.number().optional(),
  first: NodeStatusSchema.nullish(),
  last: NodeStatusSchema.nullish(),
});

export type RestListNodeStatus = z.infer<typeof RestListNodeStatusSchema>;
