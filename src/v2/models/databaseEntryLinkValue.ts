import { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { DatabaseEntryRefSchema } from './databaseEntryRef';

/** @experimental */
export const DatabaseEntryLinkValueSchema = apiObject({
  type: openEnum(['entryLink']),
  value: z.array(DatabaseEntryRefSchema).nullable(),
});

/** @experimental */
export type DatabaseEntryLinkValue = z.infer<typeof DatabaseEntryLinkValueSchema>;
