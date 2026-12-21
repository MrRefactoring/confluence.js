import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * Details about data policies.
 *
 * @experimental
 */
export const DataPolicyMetadataSchema = apiObject({
  /** Whether the workspace contains any content blocked for (inaccessible to) the requesting client application. */
  anyContentBlocked: z.boolean().optional(),
});

/** @experimental */
export type DataPolicyMetadata = z.infer<typeof DataPolicyMetadataSchema>;
