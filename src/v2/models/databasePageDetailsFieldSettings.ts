import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const DatabasePageDetailsFieldSettingsSchema = apiObject({
  /** The page-link field this lookup derives from. */
  sourceFieldId: z.string().optional(),
  /** The selected page property key. */
  pagePropertyKey: z.string().optional(),
});

/** @experimental */
export type DatabasePageDetailsFieldSettings = z.infer<typeof DatabasePageDetailsFieldSettingsSchema>;
