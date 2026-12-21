import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const DatabasePaginationMetaSchema = apiObject({
  /** Requested page size used to produce this page. */
  pageSize: z.number(),
  /** Cursor that produced this page; absent on the first page. */
  cursor: z.string().optional(),
  /** Whether another page exists after this page. */
  hasMore: z.boolean(),
});

/** @experimental */
export type DatabasePaginationMeta = z.infer<typeof DatabasePaginationMetaSchema>;
