import { z } from 'zod';

export const GetHistorySchema = z.object({
  /**
   * A comma separated list of properties to expand on the content. Default value:
   * <code>previousVersion,nextVersion,lastUpdated</code>.
   */
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  /** The id of the content. */
  id: z.string(),
});

export type GetHistory = z.input<typeof GetHistorySchema>;
