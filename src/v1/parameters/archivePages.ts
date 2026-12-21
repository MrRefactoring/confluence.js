import { z } from 'zod';

export const ArchivePagesSchema = z.object({
  pages: z
    .array(
      z.object({
        /** The `id` of the page to be archived. */
        id: z.number(),
      }),
    )
    .optional(),
  /** When true, suppresses archive notification emails to page creators. Defaults to false when omitted or null. */
  suppressNotifications: z.boolean().nullish(),
});

export type ArchivePages = z.input<typeof ArchivePagesSchema>;
