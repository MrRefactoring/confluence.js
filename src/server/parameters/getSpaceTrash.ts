import { z } from 'zod';

export const GetSpaceTrashSchema = z.object({
  /**
   * The identifier which is used to skip results from a previous query when paginating. Cursor is empty in first
   * request, to move forward or backward use cursor provided in response.
   */
  cursor: z.string().optional(),
  /** The key of the space to update. */
  spaceKey: z.string(),
  /** A comma separated list of properties to expand on the space. */
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  /** The limit of the number of labels to return, this may be restricted by fixed system limits. */
  limit: z.number().optional(),
});

export type GetSpaceTrash = z.input<typeof GetSpaceTrashSchema>;
