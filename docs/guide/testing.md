# Test paginated methods

Import the helper from `confluence.js/tests`. Return it directly from the mock. An `async` wrapper would discard the async iterator. Supply at least one response. For custom envelopes use a second argument such as `page => page.items`.

```ts
import { paginatedResponse } from 'confluence.js/tests'

const getPages = () => paginatedResponse([
  { results: [{ id: '1' }] },
  { results: [{ id: '2' }] },
])
const first = await getPages()
for await (const page of getPages()) console.log(page.id)
```
