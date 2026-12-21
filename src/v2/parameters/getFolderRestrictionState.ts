import { z } from 'zod';

export const GetFolderRestrictionStateSchema = z.object({
  /** The ID of the folder. */
  id: z.number(),
});

export type GetFolderRestrictionState = z.input<typeof GetFolderRestrictionStateSchema>;
