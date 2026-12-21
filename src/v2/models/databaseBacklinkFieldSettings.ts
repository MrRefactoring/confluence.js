import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const DatabaseBacklinkFieldSettingsSchema = apiObject({
  /** Confluence content ID of the source database. */
  sourceDatabaseContentId: z.string().optional(),
});

/** @experimental */
export type DatabaseBacklinkFieldSettings = z.infer<typeof DatabaseBacklinkFieldSettingsSchema>;
