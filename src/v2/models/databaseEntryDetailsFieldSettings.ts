import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const DatabaseEntryDetailsFieldSettingsSchema = apiObject({
  /** The link field this lookup field derives from. */
  sourceFieldId: z.string().optional(),
  /** The field being looked up. */
  lookupFieldId: z.string().optional(),
});

/** @experimental */
export type DatabaseEntryDetailsFieldSettings = z.infer<typeof DatabaseEntryDetailsFieldSettingsSchema>;
