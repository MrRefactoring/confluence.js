import type { z } from 'zod';
import { openEnum } from '#/core';

/** The type of a database field. */
export const DatabaseFieldTypeSchema = openEnum([
  'text',
  'aiSummary',
  'number',
  'checkbox',
  'date',
  'select',
  'hyperlink',
  'user',
  'attachment',
  'jiraIssue',
  'pageLink',
  'entryLink',
  'entryDetails',
  'backlink',
  'pageDetails',
  'pageLabels',
  'pageStatus',
  'jiraIssueDetails',
]);

export type DatabaseFieldType = z.infer<typeof DatabaseFieldTypeSchema>;
