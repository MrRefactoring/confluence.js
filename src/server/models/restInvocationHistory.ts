import type { z } from 'zod';
import { apiObject } from '#/core';

export const RestInvocationHistorySchema = apiObject({});

export type RestInvocationHistory = z.infer<typeof RestInvocationHistorySchema>;
