import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

/** @experimental */
export const DatabaseNumberWriteValueSchema = apiObject({
  type: openEnum(['number']),
  /**
   * Finite decimal string without exponent notation, leading plus, or leading zeroes. The numeric value must be finite
   * and must not round a nonzero value to zero. Null clears the cell.
   */
  value: z.string().nullable(),
});

/** @experimental */
export type DatabaseNumberWriteValue = z.infer<typeof DatabaseNumberWriteValueSchema>;
