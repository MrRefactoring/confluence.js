import { z } from 'zod';
import { apiObject } from '#/core';
import { JsonStringSchema } from './jsonString';
import { VersionSchema } from './version';
import { SpaceSchema } from './space';
import { ReferenceSpaceSchema } from './referenceSpace';

export const JsonSpacePropertySchema = apiObject({
  key: z.string().optional(),
  value: JsonStringSchema.nullish(),
  version: VersionSchema.nullish(),
  space: SpaceSchema.nullish(),
  spaceRef: ReferenceSpaceSchema.nullish(),
  _links: apiObject({
    base: z.string().optional(),
    context: z.string().optional(),
    self: z.string().optional(),
  }).nullish(),
  _expandable: apiObject({
    attribute: z.string().optional(),
  }).nullish(),
});

export type JsonSpaceProperty = z.infer<typeof JsonSpacePropertySchema>;
