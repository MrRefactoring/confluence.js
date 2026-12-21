import type { z } from 'zod';
import { apiObject } from '#/core';
import { DatabaseNumberFormatSchema } from './databaseNumberFormat';

/** @experimental */
export const DatabaseNumberFieldSettingsSchema = apiObject({
  format: DatabaseNumberFormatSchema.nullish(),
});

/** @experimental */
export type DatabaseNumberFieldSettings = z.infer<typeof DatabaseNumberFieldSettingsSchema>;
