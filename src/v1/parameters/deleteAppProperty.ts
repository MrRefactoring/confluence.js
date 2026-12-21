import { z } from 'zod';

export const DeleteAppPropertySchema = z.object({
  addonKey: z.string(),
  propertyKey: z.string(),
});

export type DeleteAppProperty = z.input<typeof DeleteAppPropertySchema>;
