import { z } from 'zod';

/** @experimental */
export const PutForgeAppPropertySchema = z.object({
  /** The key of the property */
  propertyKey: z.string(),
  body: z.record(z.string(), z.any()),
});

/** @experimental */
export type PutForgeAppProperty = z.input<typeof PutForgeAppPropertySchema>;
