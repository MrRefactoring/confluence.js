import { z } from 'zod';

export const GetAppPropertySchema = z.object({
  addonKey: z.string(),
  propertyKey: z.string(),
});

export type GetAppProperty = z.input<typeof GetAppPropertySchema>;
