import { z } from 'zod';

export const CountDescendantPagesSchema = z.object({
  id: z.string(),
});

export type CountDescendantPages = z.input<typeof CountDescendantPagesSchema>;
