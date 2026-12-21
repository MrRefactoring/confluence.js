import { z } from 'zod';
import { apiObject } from '#/core';
import { DatabaseFieldSchema } from './databaseField';
import { DatabasesPublicApiLinksSchema } from './databasesPublicApiLinks';
import { DatabasePaginationMetaSchema } from './databasePaginationMeta';

/** @experimental */
export const DatabaseFieldListSchema = apiObject({
  results: z.array(DatabaseFieldSchema),
  _links: DatabasesPublicApiLinksSchema,
  meta: DatabasePaginationMetaSchema,
});

/** @experimental */
export type DatabaseFieldList = z.infer<typeof DatabaseFieldListSchema>;
