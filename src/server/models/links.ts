import { z } from 'zod';
import { apiObject } from '#/core';

export const LinksSchema = apiObject({
  /** Self link */
  self: z.string().optional(),
  /** Base link */
  base: z.string().optional(),
  /** Context link */
  context: z.string().optional(),
});

export type Links = z.infer<typeof LinksSchema>;
