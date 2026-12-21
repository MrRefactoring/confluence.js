import { z } from 'zod';

export const GetPageRestrictionStateSchema = z.object({
  /** The ID of the page. */
  id: z.number(),
});

export type GetPageRestrictionState = z.input<typeof GetPageRestrictionStateSchema>;
