import { z } from 'zod';

export const SetAppPropertySchema = z.object({
  addonKey: z.string(),
  propertyKey: z.string(),
  body: z.json(),
});

export type SetAppProperty = z.input<typeof SetAppPropertySchema>;
