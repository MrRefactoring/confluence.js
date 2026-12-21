# Search with CQL

Cloud v1 and Data Center accept strings, objects, and builders. Cloud v2 clients can use a separate v1 client with the same site URL for search.

```ts
import { cql, createV1Client } from 'confluence.js'

const client = createV1Client(config)
const response = await client.search.searchByCQL({
  cql: {
    type: 'page',
    space: ['ENG', 'DOCS'],
    or: [{ title: { contains: 'Guide' } }, { label: 'manual' }],
    not: { label: 'archive' },
    orderBy: { lastModified: 'desc' },
  },
})
```

Sibling properties use AND. An array of values means IN. Use `and` and `or` with arrays of clauses and `not` with one clause. Put `orderBy` on the outer query.

```ts
const query = cql.where('type', '=', 'page')
  .and('space', 'in', ['ENG', 'DOCS'])
  .and(cql.field('creator').eq(cql.currentUser()))
  .and(cql.field('created').gte(cql.startOfDay('-7d')))
  .orderByDesc('lastModified')

console.log(query.toString())
await client.search.searchByCQL({ cql: query })
await client.search.searchUser({ cql: { 'user.fullname': { contains: 'Ann' } } })
```

`cql({ type: 'page' })` also starts a builder. Each step creates a new query. Use `.or()` and `.not()` to combine or negate existing conditions. See the [field and function catalog](./cql-reference). The server checks availability, permissions, and the final expression.

For extensions use `cql.customField('example').eq(value)` or `cql.func('customFunction', value)`. Pass untrusted text as a value. Only use `cql.raw()` and plain CQL strings for trusted expressions. They bypass quoting.
