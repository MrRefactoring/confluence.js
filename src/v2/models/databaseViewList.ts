import { z } from 'zod';
import { apiObject } from '#/core';
import { DatabaseViewSchema } from './databaseView';
import { DatabasesPublicApiLinksSchema } from './databasesPublicApiLinks';
import { DatabasePaginationMetaSchema } from './databasePaginationMeta';

/** @experimental */
export const DatabaseViewListSchema = apiObject({
  results: z.array(DatabaseViewSchema),
  _links: DatabasesPublicApiLinksSchema,
  meta: DatabasePaginationMetaSchema,
});

/** @experimental */
export type DatabaseViewList = z.infer<typeof DatabaseViewListSchema>;
