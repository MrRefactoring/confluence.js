import { z } from 'zod';

export const ScanContentSchema = z.object({
  /**
   * The identifier which is used to skip results from a previous query when paginating. Cursor is empty in first
   * request, to move forward or backward use cursor provided in response.
   */
  cursor: z.string().optional(),
  /** The space key to find content under. */
  spaceKey: z.string().optional(),
  /** A comma separated list of properties to expand on the content. Default value: <code>history,space,version</code>. */
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  /** The limit of the number of items to return, this may be restricted by fixed system limits. */
  limit: z.number().optional(),
  /**
   * The content type to return. Default value: <code>page</code>. Valid values: <code>page, blogpost, comment</code>.
   * All types are returned if fetching via list of IDS. Type is only required for first request, latest request will
   * use cursor
   */
  type: z.string().optional(),
  /**
   * List of statuses the content to be found is in. Defaults to current is not specified. If set to 'any', content in
   * 'current' and 'trashed' status will be fetched. Does not support 'historical' status for now.
   */
  status: z.array(z.string()).optional(),
});

export type ScanContent = z.input<typeof ScanContentSchema>;
