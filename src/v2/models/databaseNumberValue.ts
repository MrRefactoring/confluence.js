import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

/** @experimental */
export const DatabaseNumberValueSchema = apiObject({
  type: openEnum(['number']),
  /** Canonical finite decimal string, locale-invariant. `null` when unset. */
  value: z.string().nullable(),
});

/** @experimental */
export type DatabaseNumberValue = z.infer<typeof DatabaseNumberValueSchema>;
