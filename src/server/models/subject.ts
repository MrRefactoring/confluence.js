import { z } from 'zod';
import { apiObject } from '#/core';

export const SubjectSchema = apiObject({
  name: z.string().optional(),
  userKey: z.string().optional(),
  displayName: z.string().optional(),
  type: z.string().optional(),
});

export type Subject = z.infer<typeof SubjectSchema>;
