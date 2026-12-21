import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

/**
 * Metadata for a named view on a database.
 *
 * @experimental
 */
export const DatabaseViewSchema = apiObject({
  /** Stable identifier of the view. */
  id: z.string(),
  /** User-visible view name. */
  name: z.string(),
  type: openEnum(['table', 'gallery', 'board', 'calendar', 'timeline']),
});

/** @experimental */
export type DatabaseView = z.infer<typeof DatabaseViewSchema>;
