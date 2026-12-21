import { z } from 'zod';
import { apiObject } from '#/core';

export const ExampleMultipartFormDataSchema = apiObject({
  /** Backup file uploaded. Has to be a zip file. */
  file: z.string().optional(),
});

export type ExampleMultipartFormData = z.infer<typeof ExampleMultipartFormDataSchema>;
