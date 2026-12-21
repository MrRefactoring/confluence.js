import { z } from 'zod';
import { apiObject } from '#/core';
import { BulkTransitionSpaceSelectionSchema } from './bulkTransitionSpaceSelection';

/** @experimental */
export const BulkRemoveAccessSchema = apiObject({
  /** List of permission combination IDs to remove access for. */
  permissionCombinationIds: z.array(z.string()),
  spaceSelection: BulkTransitionSpaceSelectionSchema,
});

/** @experimental */
export type BulkRemoveAccess = z.infer<typeof BulkRemoveAccessSchema>;
