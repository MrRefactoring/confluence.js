import { z } from 'zod';

export const GetChildrenSchema = z.object({
  cursor: z.string().optional(),
  limit: z.number().optional(),
  pageId: z.string(),
});

export type GetChildren = z.input<typeof GetChildrenSchema>;
