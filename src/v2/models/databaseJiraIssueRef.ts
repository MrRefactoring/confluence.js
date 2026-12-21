import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const DatabaseJiraIssueRefSchema = apiObject({
  key: z.string(),
  cloudId: z.string().optional(),
  serverId: z.string().optional(),
});

/** @experimental */
export type DatabaseJiraIssueRef = z.infer<typeof DatabaseJiraIssueRefSchema>;
