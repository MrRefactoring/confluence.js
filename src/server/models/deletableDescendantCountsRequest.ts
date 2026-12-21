import { z } from 'zod';
import { apiObject } from '#/core';

export const DeletableDescendantCountsRequestSchema = apiObject({
  pageIds: z.array(z.number()).nullish(),
});

export type DeletableDescendantCountsRequest = z.infer<typeof DeletableDescendantCountsRequestSchema>;
