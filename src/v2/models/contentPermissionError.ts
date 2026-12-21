import { z } from 'zod';
import { apiObject } from '#/core';

export const ContentPermissionErrorSchema = apiObject({
  /** HTTP status code associated with the error. */
  status: z.number(),
  /** Stable identifier for the error category. */
  code: z.string(),
  /** Human-readable summary of the error. */
  title: z.string(),
  /** Additional details about the error, when available. */
  detail: z.string().nullish(),
});

export type ContentPermissionError = z.infer<typeof ContentPermissionErrorSchema>;
