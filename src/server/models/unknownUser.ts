import type { z } from 'zod';
import { apiObject } from '#/core';

export const UnknownUserSchema = apiObject({});

export type UnknownUser = z.infer<typeof UnknownUserSchema>;
