import { z } from 'zod';
import { apiObject } from '#/core';
import { WebResourceDependenciesSchema } from './webResourceDependencies';

export const FormattedBodySchema = apiObject({
  representation: z.string().optional(),
  value: z.string().optional(),
  webresource: WebResourceDependenciesSchema.nullish(),
});

export type FormattedBody = z.infer<typeof FormattedBodySchema>;
