import { z } from 'zod';
import { apiObject } from '#/core';

export const CredentialsSchema = apiObject({
  password: z.string().optional(),
});

export type Credentials = z.infer<typeof CredentialsSchema>;
