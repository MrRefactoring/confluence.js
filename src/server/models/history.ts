import { z } from 'zod';
import { apiObject } from '#/core';
import { ReferenceVersionSchema } from './referenceVersion';
import { PersonSchema } from './person';
import { ReferenceContributorsSchema } from './referenceContributors';
import { ReferenceContentSchema } from './referenceContent';

export const HistorySchema = apiObject({
  _links: z.record(z.string(), z.string()).nullish(),
  _expandable: z.record(z.string(), z.string()).nullish(),
  previousVersion: ReferenceVersionSchema.nullish(),
  nextVersion: ReferenceVersionSchema.nullish(),
  lastUpdated: ReferenceVersionSchema.nullish(),
  latest: z.boolean().optional(),
  createdBy: PersonSchema.nullish(),
  createdDate: z.coerce.date().optional(),
  contributors: ReferenceContributorsSchema.nullish(),
  lastUpdatedRef: ReferenceVersionSchema.nullish(),
  nextVersionRef: ReferenceVersionSchema.nullish(),
  previousVersionRef: ReferenceVersionSchema.nullish(),
  contentParentRef: ReferenceContentSchema.nullish(),
});

export type History = z.infer<typeof HistorySchema>;
