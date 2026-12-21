import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

export const FileInfoSchema = apiObject({
  name: z.string().optional(),
  creationTime: z.string().optional(),
  size: z.number().optional(),
  jobScope: openEnum(['SPACE', 'SITE']).optional(),
});

export type FileInfo = z.infer<typeof FileInfoSchema>;
