import { z } from 'zod';
import { BulkRemoveAccessSchema } from '../models';

/** @experimental */
export const BulkRemoveSpacePermissionAccessSchema = z.object(BulkRemoveAccessSchema.shape);

/** @experimental */
export type BulkRemoveSpacePermissionAccess = z.input<typeof BulkRemoveSpacePermissionAccessSchema>;
