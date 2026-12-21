import { z } from 'zod';
import { apiObject } from '#/core';

export const ContainerSummarySchema = apiObject({
  title: z.string().optional(),
  displayUrl: z.string().optional(),
});

export type ContainerSummary = z.infer<typeof ContainerSummarySchema>;
