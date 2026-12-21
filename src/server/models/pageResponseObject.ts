import { z } from 'zod';
import { apiObject } from '#/core';

export const PageResponseObjectSchema = apiObject({
  /** Results of the page response */
  results: z.array(z.record(z.string(), z.any())).nullish(),
  /** Start index of the page response */
  start: z.number().optional(),
  /** Limit of the page response */
  limit: z.number().optional(),
  /** Size of the results */
  size: z.number().optional(),
});

export type PageResponseObject = z.infer<typeof PageResponseObjectSchema>;
