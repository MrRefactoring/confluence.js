import type { z } from 'zod';
import { apiObject } from '#/core';

export const SpaceSearchResultSchema = apiObject({});

export type SpaceSearchResult = z.infer<typeof SpaceSearchResultSchema>;
