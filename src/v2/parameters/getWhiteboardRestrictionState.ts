import { z } from 'zod';

export const GetWhiteboardRestrictionStateSchema = z.object({
  /** The ID of the whiteboard. */
  id: z.number(),
});

export type GetWhiteboardRestrictionState = z.input<typeof GetWhiteboardRestrictionStateSchema>;
