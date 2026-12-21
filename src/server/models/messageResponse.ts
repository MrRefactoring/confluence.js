import { z } from 'zod';
import { apiObject } from '#/core';

export const MessageResponseSchema = apiObject({
  /** Response message */
  message: z.string().optional(),
});

export type MessageResponse = z.infer<typeof MessageResponseSchema>;
