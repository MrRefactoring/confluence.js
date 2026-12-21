import type { z } from 'zod';
import { apiObject } from '#/core';

export const UserSearchResultSchema = apiObject({});

export type UserSearchResult = z.infer<typeof UserSearchResultSchema>;
