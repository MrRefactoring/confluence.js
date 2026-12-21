import { z } from 'zod';
import { openEnum } from '#/core';
import { ContentRestrictionAddOrUpdateArraySchema } from '../models';

export const AddRestrictionsSchema = z.object({
  /** The ID of the content to add restrictions to. */
  id: z.string(),
  /**
   * A multi-value parameter indicating which properties of the content restrictions (returned in response) to expand.
   *
   * - `restrictions.user` returns the users that the restrictions apply to. Expanded by default.
   * - `restrictions.group` returns the groups that the restrictions apply to. Expanded by default.
   * - `content` returns the piece of content that the restrictions are applied to.
   */
  expand: z
    .union([
      z
        .array(
          openEnum([
            'restrictions.user',
            'read.restrictions.user',
            'update.restrictions.user',
            'restrictions.group',
            'read.restrictions.group',
            'update.restrictions.group',
            'content',
          ]),
        )
        .optional(),
      openEnum([
        'restrictions.user',
        'read.restrictions.user',
        'update.restrictions.user',
        'restrictions.group',
        'read.restrictions.group',
        'update.restrictions.group',
        'content',
      ]),
    ])
    .optional(),
  body: ContentRestrictionAddOrUpdateArraySchema,
});

export type AddRestrictions = z.input<typeof AddRestrictionsSchema>;
