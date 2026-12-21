import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const DatabaseSourceFieldSettingsSchema = apiObject({
  /** The source field this lookup derives from. */
  sourceFieldId: z.string().optional(),
});

/** @experimental */
export type DatabaseSourceFieldSettings = z.infer<typeof DatabaseSourceFieldSettingsSchema>;
