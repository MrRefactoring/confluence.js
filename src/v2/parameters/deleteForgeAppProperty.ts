import { z } from 'zod';

/** @experimental */
export const DeleteForgeAppPropertySchema = z.object({
  /** The key of the property */
  propertyKey: z.string(),
});

/** @experimental */
export type DeleteForgeAppProperty = z.input<typeof DeleteForgeAppPropertySchema>;
