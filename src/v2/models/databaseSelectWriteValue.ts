import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

/** @experimental */
export const DatabaseSelectWriteValueSchema = apiObject({
  type: openEnum(['select']),
  /**
   * Unique references to existing options in the field. A single-select field accepts at most one option. PATCH
   * replaces the selection. Null or an empty array explicitly clears the cell. Options cannot be created through an
   * entry write.
   */
  value: z
    .array(
      apiObject({
        id: z.string(),
      }),
    )
    .nullable(),
});

/** @experimental */
export type DatabaseSelectWriteValue = z.infer<typeof DatabaseSelectWriteValueSchema>;
