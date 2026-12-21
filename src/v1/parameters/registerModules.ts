import { z } from 'zod';

/** @experimental */
export const RegisterModulesSchema = z.object({
  body: z.record(z.string(), z.any()),
});

/** @experimental */
export type RegisterModules = z.input<typeof RegisterModulesSchema>;
