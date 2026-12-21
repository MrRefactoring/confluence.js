import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const DynamicModulesErrorMessageSchema = apiObject({
  /** The error message. */
  message: z.string(),
});

/** @experimental */
export type DynamicModulesErrorMessage = z.infer<typeof DynamicModulesErrorMessageSchema>;
