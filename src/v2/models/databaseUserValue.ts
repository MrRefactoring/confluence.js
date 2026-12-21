import { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { DatabaseUserRefSchema } from './databaseUserRef';

/** @experimental */
export const DatabaseUserValueSchema = apiObject({
  type: openEnum(['user']),
  value: z.array(DatabaseUserRefSchema).nullable(),
});

/** @experimental */
export type DatabaseUserValue = z.infer<typeof DatabaseUserValueSchema>;
