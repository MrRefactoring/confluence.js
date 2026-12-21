import { z } from 'zod';

export const GetSpacePropertySchema = z.object({
  /** The space to find properties under. Required. */
  spaceKey: z.string(),
  /** A comma separated list of properties to expand on the space properties. Default value: <code>version</code>. */
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  /** The limit of the number of items to return, this may be restricted by fixed system limits. */
  limit: z.string().optional(),
  /** He start point of the collection to return. */
  start: z.string().optional(),
  key: z.string(),
});

export type GetSpaceProperty = z.input<typeof GetSpacePropertySchema>;
