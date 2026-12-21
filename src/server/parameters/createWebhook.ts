import { z } from 'zod';
import { RestWebhookSchema } from '../models';

export const CreateWebhookSchema = z.object(RestWebhookSchema.shape);

export type CreateWebhook = z.input<typeof CreateWebhookSchema>;
