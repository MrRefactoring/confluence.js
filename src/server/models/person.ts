import { z } from 'zod';
import { apiObject } from '#/core';
import { IconSchema } from './icon';

export const PersonSchema = apiObject({
  username: z.string().optional(),
  email: z.string().optional(),
  userKey: z.string().optional(),
  name: z.string().optional(),
  lastLogin: z.string().optional(),
  profilePicture: IconSchema.nullish(),
  displayName: z.string().optional(),
  type: z.string().optional(),
  _links: apiObject({
    base: z.string().optional(),
    context: z.string().optional(),
    self: z.string().optional(),
  }).nullish(),
  _expandable: apiObject({
    attribute: z.string().optional(),
    profilePicture: z.string().optional(),
    status: z.string().optional(),
  }).nullish(),
});

export type Person = z.infer<typeof PersonSchema>;
