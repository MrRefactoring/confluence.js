import { z } from 'zod';

/** @experimental */
export const InviteByEmailSchema = z.object({
  body: z.record(z.string(), z.any()).optional(),
});

/** @experimental */
export type InviteByEmail = z.input<typeof InviteByEmailSchema>;
