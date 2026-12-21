import { z } from 'zod';

export const GetRootPagesSchema = z.object({
  cursor: z.string().optional(),
  spaceKey: z.string(),
  limit: z.number().optional(),
});

export type GetRootPages = z.input<typeof GetRootPagesSchema>;
