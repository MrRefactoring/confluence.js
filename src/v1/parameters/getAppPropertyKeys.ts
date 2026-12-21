import { z } from 'zod';

export const GetAppPropertyKeysSchema = z.object({
  addonKey: z.string(),
});

export type GetAppPropertyKeys = z.input<typeof GetAppPropertyKeysSchema>;
