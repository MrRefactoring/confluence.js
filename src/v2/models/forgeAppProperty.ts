import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const ForgeAppPropertySchema = apiObject({
  /** The key of the property */
  key: z.string().optional(),
  /** The value of the property */
  value: z.record(z.string(), z.any()).optional(),
});

/** @experimental */
export type ForgeAppProperty = z.infer<typeof ForgeAppPropertySchema>;
