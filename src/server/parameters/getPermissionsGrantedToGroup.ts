import { z } from 'zod';

export const GetPermissionsGrantedToGroupSchema = z.object({
  /** The name of the group to look up. */
  groupName: z.string(),
});

export type GetPermissionsGrantedToGroup = z.input<typeof GetPermissionsGrantedToGroupSchema>;
