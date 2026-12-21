import { z } from 'zod';
import { apiObject } from '#/core';

export const GetAppPropertySchema = apiObject({
  key: z.string().optional(),
  value: z.unknown().optional(),
});

export type GetAppProperty = z.infer<typeof GetAppPropertySchema>;
