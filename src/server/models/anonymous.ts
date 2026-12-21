import type { z } from 'zod';
import { apiObject } from '#/core';

export const AnonymousSchema = apiObject({});

export type Anonymous = z.infer<typeof AnonymousSchema>;
