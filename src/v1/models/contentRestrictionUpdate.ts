import { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { ContentRestrictionUserInputSchema } from './contentRestrictionUserInput';
import { UserSchema, type User, type UserInput } from './user';
import { UserArraySchema, type UserArray, type UserArrayInput } from './userArray';
import { ContentRestrictionGroupInputSchema } from './contentRestrictionGroupInput';
import { ContentSchema, type Content, type ContentInput } from './content';

export const ContentRestrictionUpdateSchema = apiObject({
  /** The operation to restrict. Include each operation at most once per request. */
  operation: openEnum(['read', 'update']),
  /**
   * At least one of `user` or `group` must be supplied. On PUT, a supplied list replaces the existing list for this
   * operation and subject type; an empty list clears it. Omitted lists are preserved. On POST, supplied lists add to
   * existing restrictions and empty lists add nothing.
   */
  restrictions: apiObject({
    /** Users to restrict, as a results object or a plain array. */
    user: z
      .union([
        apiObject({
          results: z.array(ContentRestrictionUserInputSchema),
        }),
        z.array(ContentRestrictionUserInputSchema),
        z.array(UserSchema as z.ZodType<User, UserInput>),
        UserArraySchema as z.ZodType<UserArray, UserArrayInput>,
      ])
      .optional(),
    /** Groups to restrict, as a results object or a plain array. */
    group: z
      .union([
        apiObject({
          results: z.array(ContentRestrictionGroupInputSchema),
        }),
        z.array(ContentRestrictionGroupInputSchema),
        z.array(
          apiObject({
            type: openEnum(['group']),
            id: z.string().optional(),
          }),
        ),
      ])
      .optional(),
  }),
  content: z
    .union([
      apiObject({
        /** The ID of the content to restrict. */
        id: z.string(),
      }),
      ContentSchema as z.ZodType<Content, ContentInput>,
    ])
    .optional(),
});

export type ContentRestrictionUpdate = z.infer<typeof ContentRestrictionUpdateSchema>;
