import type { z } from 'zod';
import { apiObject } from '#/core';

export const KnownUserSchema = apiObject({});

export type KnownUser = z.infer<typeof KnownUserSchema>;
