import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const BulkTransitionDecodedPermissionSchema = apiObject({
  /** The platform id of the permission (e.g. `VIEW_CONTENT`). */
  id: z.string(),
  /** Human-readable name of the permission. */
  displayName: z.string(),
});

/** @experimental */
export type BulkTransitionDecodedPermission = z.infer<typeof BulkTransitionDecodedPermissionSchema>;
