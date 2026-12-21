import { z } from 'zod';

export const GetSpaceContentOfTypeSchema = z.object({
  /** The key of the space to update. */
  spaceKey: z.string(),
  /** A comma separated list of properties to expand on the space. */
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  /**
   * A string indicating if all content, or just the root content of the space is returned. Default value:
   * <code>all</code>. Valid values: <code>all, root</code>.
   */
  depth: z.string().optional(),
  /** The limit of the number of labels to return, this may be restricted by fixed system limits. */
  limit: z.number().optional(),
  /** He start point of the collection to return. */
  start: z.number().optional(),
  /** The type of content to return with the space. Valid values: <code>page, blogpost</code>. */
  type: z.string(),
});

export type GetSpaceContentOfType = z.input<typeof GetSpaceContentOfTypeSchema>;
