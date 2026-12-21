import { z } from 'zod';

export const GetSpacePropertiesSchema = z.object({
  /** The space to find properties under. Required. */
  spaceKey: z.string(),
  /** A comma separated list of properties to expand on the space properties. Default value: <code>version</code>. */
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  /** The limit of the number of items to return, this may be restricted by fixed system limits. */
  limit: z.number().optional(),
  /** He start point of the collection to return. */
  start: z.number().optional(),
});

export type GetSpaceProperties = z.input<typeof GetSpacePropertiesSchema>;
