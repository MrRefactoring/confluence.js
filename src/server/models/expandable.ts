import { z } from 'zod';
import { apiObject } from '#/core';

export const ExpandableSchema = apiObject({
  /** Content link */
  content: z.string().optional(),
});

export type Expandable = z.infer<typeof ExpandableSchema>;
