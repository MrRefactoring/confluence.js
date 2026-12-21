import { z } from 'zod';

export const GetContentByIdSchema = z.object({
  xoauthRequestorId: z.string().optional(),
  /**
   * A comma separated list of properties to expand on the content. Default value: <code>history,space,version</code>.
   *
   * We can also specify some extensions such as <code>extensions.inlineProperties</code> (for getting inline
   * comment-specific properties) or <code>extensions.resolution</code> for the resolution status of each comment in the
   * results
   */
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  /** The id of the content. */
  id: z.string(),
  /** Version of the content. */
  version: z.number().optional(),
  /**
   * List of Content statuses to filter results on.
   *
   * Default value: <code>[current]</code>.
   */
  status: z.array(z.string()).optional(),
});

export type GetContentById = z.input<typeof GetContentByIdSchema>;
