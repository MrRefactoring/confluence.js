import { z } from 'zod';

export const GetBlogPostRestrictionStateSchema = z.object({
  /** The ID of the blog post. */
  id: z.number(),
});

export type GetBlogPostRestrictionState = z.input<typeof GetBlogPostRestrictionStateSchema>;
