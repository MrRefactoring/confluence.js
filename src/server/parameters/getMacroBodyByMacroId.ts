import { z } from 'zod';

export const GetMacroBodyByMacroIdSchema = z.object({
  /** The macroId to find the correct macro. */
  macroId: z.string(),
  /** The id of the content. */
  id: z.string(),
  /** The version of the content which the hash belongs. */
  version: z.number(),
});

export type GetMacroBodyByMacroId = z.input<typeof GetMacroBodyByMacroIdSchema>;
