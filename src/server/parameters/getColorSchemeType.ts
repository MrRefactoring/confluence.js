import { z } from 'zod';

export const GetColorSchemeTypeSchema = z.object({
  /** Space key of the space to request color scheme type for. */
  spaceKey: z.string(),
});

export type GetColorSchemeType = z.input<typeof GetColorSchemeTypeSchema>;
