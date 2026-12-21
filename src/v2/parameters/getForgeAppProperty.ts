import { z } from 'zod';

/** @experimental */
export const GetForgeAppPropertySchema = z.object({
  /** The key of the property */
  propertyKey: z.string(),
});

/** @experimental */
export type GetForgeAppProperty = z.input<typeof GetForgeAppPropertySchema>;
