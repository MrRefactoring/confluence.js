import { z } from 'zod';
import { apiObject } from '#/core';

export const UserDetailsForCreationSchema = apiObject({
  userName: z.string().optional(),
  fullName: z.string().optional(),
  email: z.string().optional(),
  password: z.string().optional(),
  notifyViaEmail: z.boolean().optional(),
});

export type UserDetailsForCreation = z.infer<typeof UserDetailsForCreationSchema>;
