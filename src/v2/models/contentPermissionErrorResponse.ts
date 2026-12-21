import { z } from 'zod';
import { apiObject } from '#/core';
import { ContentPermissionErrorSchema } from './contentPermissionError';

/** An error response that follows the Atlassian REST API error standard. */
export const ContentPermissionErrorResponseSchema = apiObject({
  errors: z.array(ContentPermissionErrorSchema),
});

export type ContentPermissionErrorResponse = z.infer<typeof ContentPermissionErrorResponseSchema>;
