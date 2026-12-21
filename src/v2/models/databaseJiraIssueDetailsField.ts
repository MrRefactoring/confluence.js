import type { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { DatabaseJiraIssueDetailsFieldSettingsSchema } from './databaseJiraIssueDetailsFieldSettings';
import { DatabaseFieldBaseSchema } from './databaseFieldBase';

/** @experimental */
export const DatabaseJiraIssueDetailsFieldSchema = apiObject(DatabaseFieldBaseSchema.shape).extend({
  type: openEnum(['jiraIssueDetails']),
  settings: DatabaseJiraIssueDetailsFieldSettingsSchema,
});

/** @experimental */
export type DatabaseJiraIssueDetailsField = z.infer<typeof DatabaseJiraIssueDetailsFieldSchema>;
