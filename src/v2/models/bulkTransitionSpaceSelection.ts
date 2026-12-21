import { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { BulkTransitionSpaceTargetSchema } from './bulkTransitionSpaceTarget';

/** @experimental */
export const BulkTransitionSpaceSelectionSchema = apiObject({
  /** The space selection type. */
  spaceType: openEnum(['ALL', 'ALL_EXCEPT_PERSONAL', 'ALL_EXCEPT_SPECIFIC', 'PERSONAL', 'SPECIFIC']),
  /** List of specific spaces. Required when spaceType is SPECIFIC or ALL_EXCEPT_SPECIFIC. */
  selectedSpaces: z.array(BulkTransitionSpaceTargetSchema).nullish(),
});

/** @experimental */
export type BulkTransitionSpaceSelection = z.infer<typeof BulkTransitionSpaceSelectionSchema>;
