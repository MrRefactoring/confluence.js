import { z } from 'zod';
import { DatabaseTextWriteValueSchema } from './databaseTextWriteValue';
import { DatabaseNumberWriteValueSchema } from './databaseNumberWriteValue';
import { DatabaseCheckboxWriteValueSchema } from './databaseCheckboxWriteValue';
import { DatabaseDateWriteValueSchema } from './databaseDateWriteValue';
import { DatabaseSelectWriteValueSchema } from './databaseSelectWriteValue';

/**
 * The value to write to a cell, discriminated on `type`.
 *
 * @experimental
 */
export const DatabaseEntryWriteValueSchema = z.union([
  DatabaseTextWriteValueSchema,
  DatabaseNumberWriteValueSchema,
  DatabaseCheckboxWriteValueSchema,
  DatabaseDateWriteValueSchema,
  DatabaseSelectWriteValueSchema,
]);

/** @experimental */
export type DatabaseEntryWriteValue = z.infer<typeof DatabaseEntryWriteValueSchema>;
