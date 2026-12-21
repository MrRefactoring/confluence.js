import { z } from 'zod';
import { apiObject } from '#/core';
import { DatabaseEntryWriteValuesSchema } from './databaseEntryWriteValues';

/** @experimental */
export const DatabaseCreateEntriesSchema = apiObject({
  /** Entries to append to the database in input order. */
  entries: z.array(
    apiObject({
      values: DatabaseEntryWriteValuesSchema,
    }),
  ),
});

/** @experimental */
export type DatabaseCreateEntries = z.infer<typeof DatabaseCreateEntriesSchema>;
