import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

/** @experimental */
export const DatabaseDateValueSchema = apiObject({
  type: openEnum(['date']),
  /**
   * Valid ISO date (`YYYY-MM-DD`) or offset-bearing datetime (`YYYY-MM-DDTHH:mm[:ss[.fraction]]Z` or the equivalent
   * with `+/-HH:MM`), depending on the field's `includesTime` setting. Seconds and fractional seconds are optional, and
   * valid stored precision is preserved. A datetime without `Z` or an explicit offset is invalid.
   */
  value: z.string().nullable(),
});

/** @experimental */
export type DatabaseDateValue = z.infer<typeof DatabaseDateValueSchema>;
