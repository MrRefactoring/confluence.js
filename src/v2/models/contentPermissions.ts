import { z } from 'zod';
import { apiObject } from '#/core';
import { ContentPermissionOutputSchema } from './contentPermissionOutput';
import { MultiEntityLinksSchema } from './multiEntityLinks';

/**
 * Contains up to 250 direct permissions on a content item. GET responses support cursor pagination to retrieve
 * additional entries.
 *
 * POST and PUT responses contain only the first 250 permissions from the resulting direct-permission set. Use the
 * corresponding GET permissions endpoint to retrieve any remaining entries.
 */
export const ContentPermissionsSchema = apiObject({
  results: z.array(ContentPermissionOutputSchema),
  _links: MultiEntityLinksSchema,
});

export type ContentPermissions = z.infer<typeof ContentPermissionsSchema>;
