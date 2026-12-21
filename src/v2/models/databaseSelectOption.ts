import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const DatabaseSelectOptionSchema = apiObject({
  id: z.string(),
  label: z.string(),
});

/** @experimental */
export type DatabaseSelectOption = z.infer<typeof DatabaseSelectOptionSchema>;
