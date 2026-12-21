import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

/** @experimental */
export const DatabaseNumberFormatSchema = apiObject({
  type: openEnum(['number', 'percent', 'currency', 'custom']),
  /** Display symbol before the value (e.g. "$"). */
  prefix: z.string().optional(),
  /** Display symbol after the value (e.g. "%"). */
  suffix: z.string().optional(),
  /** Explicit decimal precision; absent when using the format default. */
  decimalPlaces: z.number().optional(),
});

/** @experimental */
export type DatabaseNumberFormat = z.infer<typeof DatabaseNumberFormatSchema>;
