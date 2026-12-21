import { z } from 'zod';

export const GetDatabaseRestrictionStateSchema = z.object({
  /** The ID of the database. */
  id: z.number(),
});

export type GetDatabaseRestrictionState = z.input<typeof GetDatabaseRestrictionStateSchema>;
