import { z } from 'zod';

export const GetSpacePermissionsGrantedToGroupSchema = z.object({
  spaceKey: z.string(),
  groupName: z.string(),
});

export type GetSpacePermissionsGrantedToGroup = z.input<typeof GetSpacePermissionsGrantedToGroupSchema>;
