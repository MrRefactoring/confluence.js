import type { z } from 'zod';
import { apiObject } from '#/core';
import { PageResponseContentRestrictionSchema } from './pageResponseContentRestriction';

export const RelevantViewRestrictionsSchema = apiObject({
  viewContentRestrictions: PageResponseContentRestrictionSchema.nullish(),
});

export type RelevantViewRestrictions = z.infer<typeof RelevantViewRestrictionsSchema>;
