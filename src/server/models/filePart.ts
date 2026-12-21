import { z } from 'zod';
import { apiObject } from '#/core';

export const FilePartSchema = apiObject({
  name: z.string().optional(),
  value: z.string().optional(),
  size: z.number().optional(),
  inputStream: z.record(z.string(), z.any()).nullish(),
  contentType: z.string().optional(),
  formField: z.boolean().optional(),
});

export type FilePart = z.infer<typeof FilePartSchema>;
