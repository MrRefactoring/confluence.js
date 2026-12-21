import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * Links for a Databases API representation. `self` and `next` are path-only URLs. `base` is the absolute canonical
 * Confluence site base URL. `next` is present only when another page exists. Additional future link relations may be
 * added without a representation-version bump.
 *
 * @experimental
 */
export const DatabasesPublicApiLinksSchema = apiObject({
  /** Path-only URL of this resource or result page. */
  self: z.string(),
  /** Absolute canonical site base URL, including the `/wiki` context path. */
  base: z.url(),
  /** Path-only URL of the next page. */
  next: z.string().optional(),
});

/** @experimental */
export type DatabasesPublicApiLinks = z.infer<typeof DatabasesPublicApiLinksSchema>;
