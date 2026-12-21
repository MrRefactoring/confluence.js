import type { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { DatabaseJiraIssueFieldSettingsSchema } from './databaseJiraIssueFieldSettings';
import { DatabaseFieldBaseSchema } from './databaseFieldBase';

/** @experimental */
export const DatabaseJiraIssueFieldSchema = apiObject(DatabaseFieldBaseSchema.shape).extend({
  type: openEnum(['jiraIssue']),
  settings: DatabaseJiraIssueFieldSettingsSchema,
});

/** @experimental */
export type DatabaseJiraIssueField = z.infer<typeof DatabaseJiraIssueFieldSchema>;
