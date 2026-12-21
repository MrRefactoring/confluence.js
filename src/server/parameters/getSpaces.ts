import { z } from 'zod';

export const GetSpacesSchema = z.object({
  spaceKeySingle: z.string().optional(),
  /** The start point of the collection to return. */
  start: z.number().optional(),
  /** Filter the list of spaces returned by label. */
  label: z.array(z.string()).optional(),
  /** Filter the list of spaces returned by favourites. */
  favourite: z.boolean().optional(),
  /** Filter the list of spaces returned by type (global, personal). */
  type: z.string().optional(),
  /** The key of the space to fetch information from. */
  spaceKey: z.array(z.string()).optional(),
  spaceId: z.array(z.string()).optional(),
  xoauthRequestorId: z.string().optional(),
  /** A comma separated list of properties to expand on the spaces. */
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  /** Filter the list of spaces returned by retention policy. */
  hasRetentionPolicy: z.boolean().optional(),
  /** The limit of the number of spaces to return, this may be restricted by fixed system limits */
  limit: z.number().optional(),
  /** The keys of the spaces to fetch information from. */
  spaceKeys: z.string().optional(),
  /** Filter the list of spaces returned by content containing provided label. */
  contentLabel: z.array(z.string()).optional(),
  /** The ids of the spaces to fetch information from. Cannot be used in conjunction with spaceKey(s) */
  spaceIds: z.string().optional(),
  /** Filter the list of spaces returned by status (current, archived). */
  status: z.string().optional(),
});

export type GetSpaces = z.input<typeof GetSpacesSchema>;
