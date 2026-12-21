import { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { DatabaseJiraIssueRefSchema } from './databaseJiraIssueRef';

/** @experimental */
export const DatabaseJiraIssueValueSchema = apiObject({
  type: openEnum(['jiraIssue']),
  value: z.array(DatabaseJiraIssueRefSchema).nullable(),
});

/** @experimental */
export type DatabaseJiraIssueValue = z.infer<typeof DatabaseJiraIssueValueSchema>;
