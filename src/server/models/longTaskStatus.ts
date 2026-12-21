import { z } from 'zod';
import { apiObject } from '#/core';
import { MessageSchema } from './message';

export const LongTaskStatusSchema = apiObject({
  id: z.string().optional(),
  name: MessageSchema.nullish(),
  elapsedTime: z.number().optional(),
  percentageComplete: z.number().optional(),
  successful: z.boolean().optional(),
  messages: z.array(MessageSchema).nullish(),
  _links: apiObject({
    base: z.string().optional(),
    context: z.string().optional(),
    self: z.string().optional(),
  }).nullish(),
  _expandable: apiObject({
    attribute: z.string().optional(),
  }).nullish(),
});

export type LongTaskStatus = z.infer<typeof LongTaskStatusSchema>;
