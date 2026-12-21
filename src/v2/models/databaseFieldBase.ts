import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const DatabaseFieldBaseSchema = apiObject({
  /** Stable identifier of the field. */
  id: z.string(),
  /** User-visible field name. */
  name: z.string(),
  /** User-set field description. */
  description: z.string().nullable(),
});

/** @experimental */
export type DatabaseFieldBase = z.infer<typeof DatabaseFieldBaseSchema>;
