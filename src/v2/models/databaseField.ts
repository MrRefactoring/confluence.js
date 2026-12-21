import { z } from 'zod';
import { DatabaseTextFieldSchema } from './databaseTextField';
import { DatabaseAiSummaryFieldSchema } from './databaseAiSummaryField';
import { DatabaseNumberFieldSchema } from './databaseNumberField';
import { DatabaseCheckboxFieldSchema } from './databaseCheckboxField';
import { DatabaseDateFieldSchema } from './databaseDateField';
import { DatabaseSelectFieldSchema } from './databaseSelectField';
import { DatabaseHyperlinkFieldSchema } from './databaseHyperlinkField';
import { DatabaseUserFieldSchema } from './databaseUserField';
import { DatabaseAttachmentFieldSchema } from './databaseAttachmentField';
import { DatabaseJiraIssueFieldSchema } from './databaseJiraIssueField';
import { DatabasePageLinkFieldSchema } from './databasePageLinkField';
import { DatabaseEntryLinkFieldSchema } from './databaseEntryLinkField';
import { DatabaseEntryDetailsFieldSchema } from './databaseEntryDetailsField';
import { DatabaseBacklinkFieldSchema } from './databaseBacklinkField';
import { DatabasePageDetailsFieldSchema } from './databasePageDetailsField';
import { DatabasePageLabelsFieldSchema } from './databasePageLabelsField';
import { DatabasePageStatusFieldSchema } from './databasePageStatusField';
import { DatabaseJiraIssueDetailsFieldSchema } from './databaseJiraIssueDetailsField';

/**
 * A field definition whose strict settings shape is selected by `type`.
 *
 * @experimental
 */
export const DatabaseFieldSchema = z.union([
  DatabaseTextFieldSchema,
  DatabaseAiSummaryFieldSchema,
  DatabaseNumberFieldSchema,
  DatabaseCheckboxFieldSchema,
  DatabaseDateFieldSchema,
  DatabaseSelectFieldSchema,
  DatabaseHyperlinkFieldSchema,
  DatabaseUserFieldSchema,
  DatabaseAttachmentFieldSchema,
  DatabaseJiraIssueFieldSchema,
  DatabasePageLinkFieldSchema,
  DatabaseEntryLinkFieldSchema,
  DatabaseEntryDetailsFieldSchema,
  DatabaseBacklinkFieldSchema,
  DatabasePageDetailsFieldSchema,
  DatabasePageLabelsFieldSchema,
  DatabasePageStatusFieldSchema,
  DatabaseJiraIssueDetailsFieldSchema,
]);

/** @experimental */
export type DatabaseField = z.infer<typeof DatabaseFieldSchema>;
