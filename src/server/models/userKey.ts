import { z } from 'zod';
import { apiObject } from '#/core';

export const UserKeySchema = apiObject({
  _links: z.record(z.string(), z.string()).nullish(),
  userKey: z.string().optional(),
});

export type UserKey = z.infer<typeof UserKeySchema>;
