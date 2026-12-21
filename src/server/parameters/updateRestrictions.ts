import { z } from 'zod';
import { ContentRestrictionSchema } from '../models';

export const UpdateRestrictionsSchema = z.object({
  /**
   * A comma separated list of properties to expand in the response. Default is <code>restrictions.user,
   * restrictions.group</code> Default value: group.
   */
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  /** Pagination limit. */
  limit: z.string().optional(),
  /** Pagination start. */
  start: z.string().optional(),
  id: z.string(),
  body: z.array(ContentRestrictionSchema).optional(),
});

export type UpdateRestrictions = z.input<typeof UpdateRestrictionsSchema>;
