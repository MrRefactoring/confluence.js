import { z } from 'zod';

export const GetSlideRestrictionStateSchema = z.object({
  /** The ID of the slide. */
  id: z.number(),
});

export type GetSlideRestrictionState = z.input<typeof GetSlideRestrictionStateSchema>;
