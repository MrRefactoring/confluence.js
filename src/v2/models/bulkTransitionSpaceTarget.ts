import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const BulkTransitionSpaceTargetSchema = apiObject({
  /** The space ID. */
  id: z.string(),
  /** The space key. */
  key: z.string(),
});

/** @experimental */
export type BulkTransitionSpaceTarget = z.infer<typeof BulkTransitionSpaceTargetSchema>;
