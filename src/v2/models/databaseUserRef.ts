import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const DatabaseUserRefSchema = apiObject({
  accountId: z.string(),
});

/** @experimental */
export type DatabaseUserRef = z.infer<typeof DatabaseUserRefSchema>;
