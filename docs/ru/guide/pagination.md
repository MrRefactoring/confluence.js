# Пагинация

Методы с типом `PaginatedResponse` сразу запускают первый запрос. Через `await` доступны данные и метаданные первого ответа. Через `for await` можно перебрать элементы всех страниц. Каждый цикл использует общий первый ответ и запрашивает следующие страницы заново. При одновременном редактировании результаты могут измениться. Для выхода используйте `break`, для отмены запроса — `controller.abort()`. Для своего формата ответа передайте в `paginate` функции `fetchPage`, `getItems`, `getNextParameters` и объект `initialParameters`.

```ts
const controller = new AbortController()
const request = client.page.getPages({ limit: 25 }, { signal: controller.signal })
const first = await request
for await (const page of request) {
  console.log(page.title)
  if (page.title === 'Architecture') break
}
```
