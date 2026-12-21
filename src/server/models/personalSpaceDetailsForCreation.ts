import { z } from 'zod';
import { apiObject } from '#/core';

export const PersonalSpaceDetailsForCreationSchema = apiObject({
  description: z.record(z.string(), z.any()).nullish(),
  isPrivate: z.boolean().optional(),
  private: z.boolean().optional(),
});

export type PersonalSpaceDetailsForCreation = z.infer<typeof PersonalSpaceDetailsForCreationSchema>;
