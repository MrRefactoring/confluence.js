import { z } from 'zod';
import { apiObject } from '#/core';

export const MessageSchema = apiObject({
  key: z.string().optional(),
  args: z.array(z.record(z.string(), z.any())).nullish(),
  translation: z.string().optional(),
});

export type Message = z.infer<typeof MessageSchema>;
