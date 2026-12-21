# Поиск по CQL

Cloud v1 и Data Center принимают строки, объекты и запросы, собранные через builder. Для поиска из приложения на Cloud v2 создайте клиент v1 с тем же адресом сайта.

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

Соседние свойства объединяются через AND. Массив значений означает IN. Для `and` и `or` используйте массивы условий, для `not` — одно условие. Укажите `orderBy` на верхнем уровне.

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

Можно начать с `cql({ type: 'page' })`. Каждый шаг создаёт новый запрос. Используйте `.or()` и `.not()` для объединения и отрицания условий. Список полей и функций есть в [справочнике](./cql-reference). Доступность полей, права и итоговое выражение проверяет сервер.

Для расширений используйте `cql.customField('example').eq(value)` или `cql.func('customFunction', value)`. Пользовательский ввод передавайте как значение. Для `cql.raw()` и строковых запросов используйте только доверенный CQL, поскольку они передаются без экранирования.
