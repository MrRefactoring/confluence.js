import { z } from 'zod';

/** @experimental */
export const CheckAccessByEmailSchema = z.object({
  body: z.record(z.string(), z.any()).optional(),
});

/** @experimental */
export type CheckAccessByEmail = z.input<typeof CheckAccessByEmailSchema>;
