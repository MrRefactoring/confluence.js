import { z } from 'zod';
import { DatabaseTextFieldSettingsSchema } from './databaseTextFieldSettings';
import { DatabaseAiSummaryFieldSettingsSchema } from './databaseAiSummaryFieldSettings';
import { DatabaseNumberFieldSettingsSchema } from './databaseNumberFieldSettings';
import { DatabaseSelectFieldSettingsSchema } from './databaseSelectFieldSettings';
import { DatabaseDateFieldSettingsSchema } from './databaseDateFieldSettings';
import { DatabaseJiraIssueFieldSettingsSchema } from './databaseJiraIssueFieldSettings';
import { DatabaseEntryDetailsFieldSettingsSchema } from './databaseEntryDetailsFieldSettings';
import { DatabaseJiraIssueDetailsFieldSettingsSchema } from './databaseJiraIssueDetailsFieldSettings';
import { DatabasePageDetailsFieldSettingsSchema } from './databasePageDetailsFieldSettings';
import { DatabaseSourceFieldSettingsSchema } from './databaseSourceFieldSettings';
import { DatabaseBacklinkFieldSettingsSchema } from './databaseBacklinkFieldSettings';
import { DatabaseEmptyFieldSettingsSchema } from './databaseEmptyFieldSettings';

/**
 * Strict settings shape selected by the parent `DatabaseField.type`. Lookup-field settings expose source identifiers
 * but lookup values remain `null` in this representation version. Types without projected settings return an empty
 * object.
 */
export const DatabaseFieldSettingsSchema = z.union([
  DatabaseTextFieldSettingsSchema,
  DatabaseAiSummaryFieldSettingsSchema,
  DatabaseNumberFieldSettingsSchema,
  DatabaseSelectFieldSettingsSchema,
  DatabaseDateFieldSettingsSchema,
  DatabaseJiraIssueFieldSettingsSchema,
  DatabaseEntryDetailsFieldSettingsSchema,
  DatabaseJiraIssueDetailsFieldSettingsSchema,
  DatabasePageDetailsFieldSettingsSchema,
  DatabaseSourceFieldSettingsSchema,
  DatabaseBacklinkFieldSettingsSchema,
  DatabaseEmptyFieldSettingsSchema,
]);

export type DatabaseFieldSettings = z.infer<typeof DatabaseFieldSettingsSchema>;
