import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const DatabasePageRefSchema = apiObject({
  contentId: z.string(),
});

/** @experimental */
export type DatabasePageRef = z.infer<typeof DatabasePageRefSchema>;
