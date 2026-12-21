import { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { DatabasePageRefSchema } from './databasePageRef';

/** @experimental */
export const DatabasePageLinkValueSchema = apiObject({
  type: openEnum(['pageLink']),
  value: z.array(DatabasePageRefSchema).nullable(),
});

/** @experimental */
export type DatabasePageLinkValue = z.infer<typeof DatabasePageLinkValueSchema>;
