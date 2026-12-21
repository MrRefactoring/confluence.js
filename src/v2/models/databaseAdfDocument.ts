import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

/**
 * Minimal Atlassian Document Format envelope.
 *
 * @experimental
 */
export const DatabaseAdfDocumentSchema = apiObject({
  version: z.number(),
  type: openEnum(['doc']),
  content: z.array(z.unknown()).nullish(),
});

/** @experimental */
export type DatabaseAdfDocument = z.infer<typeof DatabaseAdfDocumentSchema>;
