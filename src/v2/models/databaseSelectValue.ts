import { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { DatabaseSelectOptionSchema } from './databaseSelectOption';

/** @experimental */
export const DatabaseSelectValueSchema = apiObject({
  type: openEnum(['select']),
  value: z.array(DatabaseSelectOptionSchema).nullable(),
});

/** @experimental */
export type DatabaseSelectValue = z.infer<typeof DatabaseSelectValueSchema>;
