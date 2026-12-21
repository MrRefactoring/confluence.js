import { z } from 'zod';
import { apiObject } from '#/core';
import { ContentPermissionOutputSchema } from './contentPermissionOutput';
import { MultiEntityLinksSchema } from './multiEntityLinks';

export const PagePermissionsSchema = apiObject({
  results: z.array(ContentPermissionOutputSchema).optional(),
  _links: MultiEntityLinksSchema.optional(),
});

export type PagePermissions = z.infer<typeof PagePermissionsSchema>;
