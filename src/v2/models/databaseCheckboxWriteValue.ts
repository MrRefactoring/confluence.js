import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

/** @experimental */
export const DatabaseCheckboxWriteValueSchema = apiObject({
  type: openEnum(['checkbox']),
  /** True or false; null clears the cell to its unchecked state. */
  value: z.boolean().nullable(),
});

/** @experimental */
export type DatabaseCheckboxWriteValue = z.infer<typeof DatabaseCheckboxWriteValueSchema>;
