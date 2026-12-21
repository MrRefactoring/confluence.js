import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const DatabaseEntryRefSchema = apiObject({
  entryId: z.string(),
  /** Absent when the target entry is in the same database. */
  databaseContentId: z.string().optional(),
});

/** @experimental */
export type DatabaseEntryRef = z.infer<typeof DatabaseEntryRefSchema>;
