import { z } from 'zod';

export const GetSpaceColorSchemeSchema = z.object({
  /** Space key of the space to request color scheme for. */
  spaceKey: z.string(),
});

export type GetSpaceColorScheme = z.input<typeof GetSpaceColorSchemeSchema>;
