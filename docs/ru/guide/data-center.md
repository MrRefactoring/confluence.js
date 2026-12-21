# Confluence Data Center

Для версий 9.2 и 10.2 используется один клиент. Включите путь установки в `host` и передайте персональный токен доступа. Клиент сам добавит `/rest/api`. Доступность методов зависит от сервера. См. [таблицу версий и проверок](./dc-coverage).

```ts
import { createServerClient } from 'confluence.js'

const dc = createServerClient({
  host: 'https://wiki.example.com/confluence',
  auth: { type: 'bearer', token: process.env.CONFLUENCE_TOKEN! },
})
const info = await dc.serverInformation.getServerInformation()
const result = await dc.contentResource.searchContentByCQL({ cql: { type: 'page' } })
```
