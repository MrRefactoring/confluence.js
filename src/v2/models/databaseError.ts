import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

/** @experimental */
export const DatabaseErrorSchema = apiObject({
  /** Optional server-generated correlation ID. */
  id: z.string().optional(),
  /** HTTP status code duplicated from the response status. */
  status: z.number(),
  /** Stable machine-readable error code. */
  code: openEnum([
    'INVALID_CURSOR',
    'UNSUPPORTED_CURSOR_VERSION',
    'CURSOR_QUERY_MISMATCH',
    'INVALID_FILTER',
    'UNSUPPORTED_FILTER_OPERATOR',
    'FIELD_NOT_FILTERABLE',
    'FIELD_NOT_SORTABLE',
    'UNSUPPORTED_SORT_MODIFIER',
    'INVALID_SORT',
    'INVALID_PAGE_LIMIT',
    'DATABASE_NOT_FOUND',
    'FEATURE_NOT_ENABLED',
    'INVALID_REQUEST',
    'INVALID_ENTRY_COUNT',
    'INVALID_FIELD_VALUE',
    'UNKNOWN_FIELD',
    'FIELD_NOT_WRITABLE',
    'DUPLICATE_ENTRY_ID',
    'UNSUPPORTED_PRECONDITION',
    'ADMISSION_LIMIT_EXCEEDED',
    'REQUEST_TOO_LARGE',
    'WRITE_FAILED',
    'RESPONSE_VALIDATION_FAILED',
    'WRITE_OUTCOME_UNKNOWN',
    'ENTRY_NOT_FOUND',
    'DATABASE_TOO_LARGE',
    'SERVICE_DISABLED',
    'SERVICE_UNAVAILABLE',
    'REQUEST_TIMEOUT',
  ]),
  /** Human-readable summary of the error. */
  title: z.string(),
  /** Human-readable detail; may be absent when it is unsafe to expose. */
  detail: z.string().nullish(),
});

/** @experimental */
export type DatabaseError = z.infer<typeof DatabaseErrorSchema>;
