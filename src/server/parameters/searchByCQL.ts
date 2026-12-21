import { ContentQuerySchema } from '#/cql';
import { z } from 'zod';

export const SearchByCQLSchema = z.object({
  /**
   * The execution context for CQL functions, provides current space key and content id. If this is not provided some
   * CQL functions will not be available.
   */
  cqlcontext: z.string().optional(),
  /** The properties to expand on the search result, this may cause database requests for some properties */
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  /** Whether to include content in archived spaces in the result, this defaults to false. */
  includeArchivedSpaces: z.boolean().optional(),
  /** The limit of the number of items to return, this may be restricted by fixed system limits. */
  limit: z.number().optional(),
  /** He start point of the collection to return. */
  start: z.number().optional(),
  /** The excerpt strategy to apply to the result, one of : indexed, highlight, none. This defaults to highlight. */
  excerpt: z.string().optional(),
  /**
   * The CQL query see <a
   * href='https://developer.atlassian.com/confdev/confluence-rest-api/advanced-searching-using-cql'>advanced searching
   * in confluence using CQL</a>
   */
  cql: ContentQuerySchema.optional(),
});

export type SearchByCQL = z.input<typeof SearchByCQLSchema>;
