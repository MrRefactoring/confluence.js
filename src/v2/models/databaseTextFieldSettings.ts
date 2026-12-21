import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const DatabaseTextFieldSettingsSchema = apiObject({
  /** `true` when the field accepts rich text (ADF). */
  richText: z.boolean(),
});

/** @experimental */
export type DatabaseTextFieldSettings = z.infer<typeof DatabaseTextFieldSettingsSchema>;
