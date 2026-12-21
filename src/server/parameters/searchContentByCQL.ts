import { ContentQuerySchema } from '#/cql';
import { z } from 'zod';

export const SearchContentByCQLSchema = z.object({
  /** The context to execute a cql search in, this is the json serialized form of SearchContext */
  cqlcontext: z.string().optional(),
  xoauthRequestorId: z.string().optional(),
  /** A comma separated list of properties to expand on the content. Default value: <code>history,space,version</code>. */
  expand: z.union([z.string().optional(), z.array(z.string())]).optional(),
  /** The limit of the number of items to return, this may be restricted by fixed system limits. */
  limit: z.number().optional(),
  /** The start point of the collection to return. */
  start: z.number().optional(),
  /** A cql query string to use to locate content. */
  cql: ContentQuerySchema.optional(),
});

export type SearchContentByCQL = z.input<typeof SearchContentByCQLSchema>;
