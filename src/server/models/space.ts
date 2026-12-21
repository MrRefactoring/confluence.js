import { z } from 'zod';
import { apiObject } from '#/core';
import { ReferenceIconSchema } from './referenceIcon';
import { ReferenceContentSchema } from './referenceContent';
import { PersonSchema } from './person';
import { ReferenceSpaceRetentionPolicySchema } from './referenceSpaceRetentionPolicy';
import { ReferenceSpacePermissionContainerSchema } from './referenceSpacePermissionContainer';

export const SpaceSchema = apiObject({
  id: z.number().optional(),
  key: z.string().optional(),
  name: z.string().optional(),
  status: z.string().optional(),
  icon: ReferenceIconSchema.nullish(),
  description: z.record(z.string(), z.any()).nullish(),
  homepage: ReferenceContentSchema.nullish(),
  links: z.record(z.string(), z.any()).nullish(),
  type: z.string().optional(),
  creator: PersonSchema.nullish(),
  creationDate: z.coerce.date().optional(),
  lastModifier: PersonSchema.nullish(),
  lastModificationDate: z.coerce.date().optional(),
  metadata: z.record(z.string(), z.any()).nullish(),
  retentionPolicy: ReferenceSpaceRetentionPolicySchema.nullish(),
  permissions: ReferenceSpacePermissionContainerSchema.nullish(),
  _links: apiObject({
    base: z.string().optional(),
    context: z.string().optional(),
    self: z.string().optional(),
    webui: z.string().optional(),
    collection: z.string().optional(),
  }).nullish(),
  _expandable: apiObject({
    attribute: z.string().optional(),
    metadata: z.string().optional(),
    permissions: z.string().optional(),
    icon: z.string().optional(),
    description: z.string().optional(),
    retentionPolicy: z.string().optional(),
    homepage: z.string().optional(),
  }).nullish(),
});

export type Space = z.infer<typeof SpaceSchema>;
