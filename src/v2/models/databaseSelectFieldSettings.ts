import { z } from 'zod';
import { apiObject } from '#/core';
import { DatabaseSelectOptionSchema } from './databaseSelectOption';

/** @experimental */
export const DatabaseSelectFieldSettingsSchema = apiObject({
  /** Ordered list of configured options. */
  options: z.array(DatabaseSelectOptionSchema),
});

/** @experimental */
export type DatabaseSelectFieldSettings = z.infer<typeof DatabaseSelectFieldSettingsSchema>;
