import { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { DatabaseAttachmentRefSchema } from './databaseAttachmentRef';

/** @experimental */
export const DatabaseAttachmentValueSchema = apiObject({
  type: openEnum(['attachment']),
  value: z.array(DatabaseAttachmentRefSchema).nullable(),
});

/** @experimental */
export type DatabaseAttachmentValue = z.infer<typeof DatabaseAttachmentValueSchema>;
