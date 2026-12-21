import type { z } from 'zod';
import { apiObject } from '#/core';

export const ContentSearchResultSchema = apiObject({});

export type ContentSearchResult = z.infer<typeof ContentSearchResultSchema>;
