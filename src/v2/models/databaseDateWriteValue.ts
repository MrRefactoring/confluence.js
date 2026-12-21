import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

/** @experimental */
export const DatabaseDateWriteValueSchema = apiObject({
  type: openEnum(['date']),
  /**
   * Valid calendar date (`YYYY-MM-DD`) or offset-bearing datetime (`YYYY-MM-DDTHH:mm[:ss[.fraction]]Z` or the
   * equivalent with `+/-HH:MM`). Seconds are optional; fractional seconds accept 1–3 digits. Finer precision is
   * rejected without truncation. Supplied precision and offsets are preserved independently of the field's current
   * `includesTime` setting. Calendar dates, times, and offsets are validated; offsets must be within ±14:00. Null
   * clears the cell.
   */
  value: z.string().nullable(),
});

/** @experimental */
export type DatabaseDateWriteValue = z.infer<typeof DatabaseDateWriteValueSchema>;
