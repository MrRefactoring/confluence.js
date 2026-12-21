import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const DatabaseDateFieldSettingsSchema = apiObject({
  /**
   * When `true`, values are offset-bearing datetimes in the form `YYYY-MM-DDTHH:mm[:ss[.fraction]]Z` or the equivalent
   * with `+/-HH:MM`. When `false`, values are date-only (`YYYY-MM-DD`).
   */
  includesTime: z.boolean(),
});

/** @experimental */
export type DatabaseDateFieldSettings = z.infer<typeof DatabaseDateFieldSettingsSchema>;
