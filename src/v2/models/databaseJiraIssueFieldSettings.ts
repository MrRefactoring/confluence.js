import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const DatabaseJiraIssueFieldSettingsSchema = apiObject({
  /** Connected Jira Cloud site ID. */
  cloudId: z.string().optional(),
  /** Connected Jira Server/Data Center site ID. */
  serverId: z.string().optional(),
});

/** @experimental */
export type DatabaseJiraIssueFieldSettings = z.infer<typeof DatabaseJiraIssueFieldSettingsSchema>;
