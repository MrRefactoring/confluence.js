import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

/** @experimental */
export const DatabaseTextWriteValueSchema = apiObject({
  type: openEnum(['text']),
  /**
   * Plain text only. Null or an empty string clears the cell. C0 control characters other than line feed and carriage
   * return are removed. The resulting text must not exceed 100,000 UTF-16 code units.
   */
  plain: z.string().nullable(),
});

/** @experimental */
export type DatabaseTextWriteValue = z.infer<typeof DatabaseTextWriteValueSchema>;
