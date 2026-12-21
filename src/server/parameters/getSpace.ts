import { z } from 'zod';

export const GetSpaceSchema = z.object({
  /** The key of the space to update. */
  spaceKey: z.string(),
  xoauthRequestorId: z.string().optional(),
  /** A comma separated list of properties to expand on the space. */
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
});

export type GetSpace = z.input<typeof GetSpaceSchema>;
