import type { z } from 'zod';
import { apiObject, openEnum } from '#/core';

/**
 * Lookup-derived field types (entryDetails, backlink, pageDetails, pageLabels, pageStatus, jiraIssueDetails) return
 * objects with a `value` property of `null`.
 *
 * @experimental
 */
export const DatabaseNullLookupValueSchema = apiObject({
  type: openEnum(['entryDetails', 'backlink', 'pageDetails', 'pageLabels', 'pageStatus', 'jiraIssueDetails']),
  /** Always `null`. */
  value: openEnum(['null']).nullable(),
});

/** @experimental */
export type DatabaseNullLookupValue = z.infer<typeof DatabaseNullLookupValueSchema>;
