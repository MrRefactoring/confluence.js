import { z } from 'zod';
import { BulkAssignRolesSchema } from '../models';

/** @experimental */
export const BulkAssignSpacePermissionRolesSchema = z.object(BulkAssignRolesSchema.shape);

/** @experimental */
export type BulkAssignSpacePermissionRoles = z.input<typeof BulkAssignSpacePermissionRolesSchema>;
