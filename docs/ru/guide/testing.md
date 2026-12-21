# Тестирование пагинации

Импортируйте функцию из `confluence.js/tests`. Возвращайте результат из мока напрямую. Обёртка `async` потеряет асинхронный итератор. Передайте минимум один ответ. Для нестандартной структуры задайте вторым аргументом функцию вида `page => page.items`.

```ts
import { paginatedResponse } from 'confluence.js/tests'

const getPages = () => paginatedResponse([
  { results: [{ id: '1' }] },
  { results: [{ id: '2' }] },
])
const first = await getPages()
for await (const page of getPages()) console.log(page.id)
```
