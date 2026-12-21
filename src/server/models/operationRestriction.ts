import { z } from 'zod';
import { apiObject } from '#/core';
import { RestrictionsSchema } from './restrictions';
import { LinksSchema } from './links';
import { ExpandableSchema } from './expandable';

export const OperationRestrictionSchema = apiObject({
  _links: z.record(z.string(), z.string()).nullish(),
  _expandable: z.record(z.string(), z.string()).nullish(),
  /** The operation type */
  operation: z.string().optional(),
  restrictions: RestrictionsSchema.nullish(),
  get_links: LinksSchema.nullish(),
  get_expandable: ExpandableSchema.nullish(),
});

export type OperationRestriction = z.infer<typeof OperationRestrictionSchema>;
