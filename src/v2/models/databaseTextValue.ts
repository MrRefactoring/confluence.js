import { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { DatabaseAdfDocumentSchema } from './databaseAdfDocument';

/** @experimental */
export const DatabaseTextValueSchema = apiObject({
  type: openEnum(['text']),
  plain: z.string().nullable(),
  rich: DatabaseAdfDocumentSchema,
});

/** @experimental */
export type DatabaseTextValue = z.infer<typeof DatabaseTextValueSchema>;
