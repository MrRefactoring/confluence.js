import { z } from 'zod';
import { openEnum } from '#/core';

export const ReindexSchema = z.object({
  /**
   * Optional space keys to limit the reindex to specific spaces. If specified, only content within these spaces will be
   * reindexed. If no space key's are specified, the entire site will be reindexed. Multiple space keys can be provided
   * to reindex multiple spaces. If a space key does not match any existing space, it will be silently ignored.
   */
  spaceKey: z.array(z.string()).optional(),
  /**
   * The reindex options to control what content types are indexed. Available options:
   *
   * - CONTENT_ONLY: Index only content (pages, blog posts, etc.)
   * - ATTACHMENT_ONLY: Index only file attachments
   * - USER_ONLY: Index only user information (Only relevant for whole site reindexing, not for specific spaces)
   *
   * If no options are specified, a full reindex of all relevant content types will be performed. Multiple options can
   * be specified to index specific combinations of content types.
   */
  option: z.array(openEnum(['CONTENT_ONLY', 'ATTACHMENT_ONLY', 'USER_ONLY'])).optional(),
});

export type Reindex = z.input<typeof ReindexSchema>;
