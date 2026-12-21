import { z } from 'zod';
import { apiObject } from '#/core';

export const UserDetailsForUpdateSchema = apiObject({
  fullName: z.string().optional(),
  email: z.string().optional(),
  currentPassword: z.string().optional(),
});

export type UserDetailsForUpdate = z.infer<typeof UserDetailsForUpdateSchema>;
