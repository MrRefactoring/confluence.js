import { z } from 'zod';
import { apiObject } from '#/core';
import { DatabaseErrorSchema } from './databaseError';

/**
 * Structured Confluence V2 error envelope. The HTTP status and `code` are the stable machine-readable contract. `title`
 * and `detail` are human-readable, and their exact text is not stable; clients must not use them for program logic.
 *
 * @experimental
 */
export const DatabaseErrorResponseSchema = apiObject({
  errors: z.array(DatabaseErrorSchema),
});

/** @experimental */
export type DatabaseErrorResponse = z.infer<typeof DatabaseErrorResponseSchema>;
