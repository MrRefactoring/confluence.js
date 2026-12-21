import { z } from 'zod';
import { apiObject } from '#/core';

export const PasswordChangeDetailsSchema = apiObject({
  oldPassword: z.string().optional(),
  newPassword: z.string().optional(),
});

export type PasswordChangeDetails = z.infer<typeof PasswordChangeDetailsSchema>;
