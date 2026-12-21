import { z } from 'zod';
import { apiObject } from '#/core';
import { OperationRestrictionSchema } from './operationRestriction';
import { LinksSchema } from './links';

export const MockRestrictionsResponseSchema = apiObject({
  _links: z.record(z.string(), z.string()).nullish(),
  read: OperationRestrictionSchema.nullish(),
  update: OperationRestrictionSchema.nullish(),
  /** Map of operation to OperationRestriction, representing the restrictions by operation */
  restrictions: z.record(z.string(), z.any()).nullish(),
  get_links: LinksSchema.nullish(),
});

export type MockRestrictionsResponse = z.infer<typeof MockRestrictionsResponseSchema>;
