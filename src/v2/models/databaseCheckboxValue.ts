import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

/** @experimental */
export const DatabaseCheckboxValueSchema = apiObject({
  type: openEnum(['checkbox']),
  value: z.boolean().nullable(),
});

/** @experimental */
export type DatabaseCheckboxValue = z.infer<typeof DatabaseCheckboxValueSchema>;
