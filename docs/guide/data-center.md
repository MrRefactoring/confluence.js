# Confluence Data Center

Use one client for 9.2 and 10.2. Include the deployment context in `host`. Supply a personal access token. The client adds `/rest/api` to requests. The server determines which operations are available. See the [version and test matrix](./dc-coverage).

```ts
import { createServerClient } from 'confluence.js'

const dc = createServerClient({
  host: 'https://wiki.example.com/confluence',
  auth: { type: 'bearer', token: process.env.CONFLUENCE_TOKEN! },
})
const info = await dc.serverInformation.getServerInformation()
const result = await dc.contentResource.searchContentByCQL({ cql: { type: 'page' } })
```
