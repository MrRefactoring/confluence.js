import { z } from 'zod';
import { DatabaseEntryWriteValueSchema } from './databaseEntryWriteValue';

/**
 * Nonempty map of existing field UUIDs to typed values. Each value's type must match the field. Field UUID keys are
 * validated by the server. These request shapes are distinct from read responses; rich text, read-only metadata, option
 * labels, and derived field values are not accepted.
 *
 * @experimental
 */
export const DatabaseEntryWriteValuesSchema = z.record(z.string(), DatabaseEntryWriteValueSchema);

/** @experimental */
export type DatabaseEntryWriteValues = z.infer<typeof DatabaseEntryWriteValuesSchema>;
