import { z } from 'zod';
import { apiObject } from '#/core';
import { DetailedInvocationResultSchema } from './detailedInvocationResult';
import { DetailedInvocationRequestSchema } from './detailedInvocationRequest';
import { WebhookEventSchema } from './webhookEvent';
import { WebhookScopeSchema } from './webhookScope';

export const DetailedInvocationSchema = apiObject({
  result: DetailedInvocationResultSchema.nullish(),
  request: DetailedInvocationRequestSchema.nullish(),
  event: WebhookEventSchema.nullish(),
  id: z.string().optional(),
  duration: apiObject({
    seconds: z.number().optional(),
    zero: z.boolean().optional(),
    nano: z.number().optional(),
    negative: z.boolean().optional(),
    positive: z.boolean().optional(),
    units: z
      .array(
        apiObject({
          durationEstimated: z.boolean().optional(),
          timeBased: z.boolean().optional(),
          dateBased: z.boolean().optional(),
        }),
      )
      .nullish(),
  }).nullish(),
  start: z.coerce.date().optional(),
  eventScope: WebhookScopeSchema.nullish(),
  finish: z.coerce.date().optional(),
});

export type DetailedInvocation = z.infer<typeof DetailedInvocationSchema>;
