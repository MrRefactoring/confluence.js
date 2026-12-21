import { z } from 'zod';
import { DatabaseTextValueSchema } from './databaseTextValue';
import { DatabaseAiSummaryValueSchema } from './databaseAiSummaryValue';
import { DatabaseNumberValueSchema } from './databaseNumberValue';
import { DatabaseCheckboxValueSchema } from './databaseCheckboxValue';
import { DatabaseDateValueSchema } from './databaseDateValue';
import { DatabaseSelectValueSchema } from './databaseSelectValue';
import { DatabaseHyperlinkValueSchema } from './databaseHyperlinkValue';
import { DatabaseUserValueSchema } from './databaseUserValue';
import { DatabaseAttachmentValueSchema } from './databaseAttachmentValue';
import { DatabaseJiraIssueValueSchema } from './databaseJiraIssueValue';
import { DatabasePageLinkValueSchema } from './databasePageLinkValue';
import { DatabaseEntryLinkValueSchema } from './databaseEntryLinkValue';
import { DatabaseNullLookupValueSchema } from './databaseNullLookupValue';

/**
 * The value of a single field on an entry, discriminated on `type`. Shape varies by field type: some are stored
 * directly, some are stable references to other resources, and lookup-derived field values are objects with a `value`
 * property of `null`.
 *
 * @experimental
 */
export const DatabaseFieldValueSchema = z.union([
  DatabaseTextValueSchema,
  DatabaseAiSummaryValueSchema,
  DatabaseNumberValueSchema,
  DatabaseCheckboxValueSchema,
  DatabaseDateValueSchema,
  DatabaseSelectValueSchema,
  DatabaseHyperlinkValueSchema,
  DatabaseUserValueSchema,
  DatabaseAttachmentValueSchema,
  DatabaseJiraIssueValueSchema,
  DatabasePageLinkValueSchema,
  DatabaseEntryLinkValueSchema,
  DatabaseNullLookupValueSchema,
]);

/** @experimental */
export type DatabaseFieldValue = z.infer<typeof DatabaseFieldValueSchema>;
