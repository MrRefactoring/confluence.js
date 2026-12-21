import { z } from 'zod';

export const GetContentSchema = z.object({
  /** The space key to find content under. */
  spaceKey: z.string().optional(),
  xoauthRequestorId: z.string().optional(),
  /** A comma separated list of properties to expand on the content. Default value: <code>history,space,version</code>. */
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  /** The limit of the number of items to return, this may be restricted by fixed system limits. */
  limit: z.number().optional(),
  /** The start point of the collection to return. */
  start: z.number().optional(),
  /**
   * The posting day of the blog post. Required for <code>blogpost</code> type. Format: <code>yyyy-mm-dd</code>.
   * Example: <code>2013-02-13</code>
   */
  postingDay: z.string().optional(),
  /** A list of content ids to fetch. */
  ids: z.array(z.string()).optional(),
  /** The title of the page to find. Required for <code>page</code> type. */
  title: z.string().optional(),
  /**
   * The content type to return. Default value: <code>page</code>. Valid values: <code>page, blogpost</code>. All types
   * are returned if fetching via list of IDS
   */
  type: z.string().optional(),
  /**
   * List of statuses the content to be found is in. Defaults to current is not specified. If set to 'any', content in
   * 'current' and 'trashed' status will be fetched. Does not support 'historical' status for now.
   */
  status: z.array(z.string()).optional(),
});

export type GetContent = z.input<typeof GetContentSchema>;
