import { z } from 'zod';

export const ResetSpaceColorSchemeSchema = z.object({
  /** Space key of the space to reset color scheme for. */
  spaceKey: z.string(),
});

export type ResetSpaceColorScheme = z.input<typeof ResetSpaceColorSchemeSchema>;
