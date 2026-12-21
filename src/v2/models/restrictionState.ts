import { z } from 'zod';
import { apiObject } from '#/core';
import { ContentRestrictionStateSchema } from './contentRestrictionState';

/** The direct restriction state of a content item. Inherited restrictions are not included. */
export const RestrictionStateSchema = apiObject({
  state: ContentRestrictionStateSchema,
  /** ISO-8601 timestamp of when the restriction was set. Absent when the state is `OPEN`. */
  createdAt: z.coerce.date().optional(),
  /** Atlassian Account ID of the user who set the restriction. Absent when the state is `OPEN`. */
  createdBy: z.string().optional(),
  /** Deprecated alias for `createdBy`. Use `createdBy` instead. Absent when the state is `OPEN`. */
  createdByAaid: z.string().optional(),
});

export type RestrictionState = z.infer<typeof RestrictionStateSchema>;
