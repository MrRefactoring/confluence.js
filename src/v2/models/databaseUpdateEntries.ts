import { z } from 'zod';
import { apiObject } from '#/core';
import { DatabaseEntryWriteValuesSchema } from './databaseEntryWriteValues';

/** @experimental */
export const DatabaseUpdateEntriesSchema = apiObject({
  /** Entry IDs must be unique within the batch. */
  entries: z.array(
    apiObject({
      /** UUID of an existing entry in this database. */
      id: z.string(),
      values: DatabaseEntryWriteValuesSchema,
    }),
  ),
});

/** @experimental */
export type DatabaseUpdateEntries = z.infer<typeof DatabaseUpdateEntriesSchema>;
