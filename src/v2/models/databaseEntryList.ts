import { z } from 'zod';
import { apiObject } from '#/core';
import { DatabaseEntrySchema } from './databaseEntry';
import { DatabasesPublicApiLinksSchema } from './databasesPublicApiLinks';
import { DatabasePaginationMetaSchema } from './databasePaginationMeta';

/** @experimental */
export const DatabaseEntryListSchema = apiObject({
  results: z.array(DatabaseEntrySchema),
  _links: DatabasesPublicApiLinksSchema,
  meta: DatabasePaginationMetaSchema,
});

/** @experimental */
export type DatabaseEntryList = z.infer<typeof DatabaseEntryListSchema>;
