import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const DatabaseJiraIssueDetailsFieldSettingsSchema = apiObject({
  /** The Jira issue field this lookup derives from. */
  sourceFieldId: z.string().optional(),
  /** The selected Jira field key. */
  jiraFieldKey: z.string().optional(),
});

/** @experimental */
export type DatabaseJiraIssueDetailsFieldSettings = z.infer<typeof DatabaseJiraIssueDetailsFieldSettingsSchema>;
