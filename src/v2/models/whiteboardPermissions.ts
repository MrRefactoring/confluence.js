import { z } from 'zod';
import { apiObject } from '#/core';
import { ContentPermissionOutputSchema } from './contentPermissionOutput';
import { MultiEntityLinksSchema } from './multiEntityLinks';

export const WhiteboardPermissionsSchema = apiObject({
  results: z.array(ContentPermissionOutputSchema).optional(),
  _links: MultiEntityLinksSchema.optional(),
});

export type WhiteboardPermissions = z.infer<typeof WhiteboardPermissionsSchema>;
