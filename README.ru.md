# confluence.js

Клиент Confluence для TypeScript и JavaScript. Один пакет содержит Cloud v1, Cloud v2 и Data Center. Работает в Node.js 22+ и современных браузерах. Формат модулей — ESM. Ответы проверяются через Zod 4.

[English](./README.md) · [Документация](https://mrrefactoring.github.io/confluence.js/ru/) · [Справочник API](https://mrrefactoring.github.io/confluence.js/ru/api/)

## Установка

```sh
npm install confluence.js
```

## Выбор клиента

| Фабрика | Назначение |
| --- | --- |
| `createV2Client` | Cloud v2, 260 методов. Страницы, пространства, базы данных и права доступа |
| `createV1Client` | Cloud v1, 134 метода. Поиск, загрузка вложений и свойства Connect-приложений |
| `createServerClient` | Data Center, 181 метод. Доступность зависит от версии |

В Cloud передавайте адрес сайта без пути API. Для базовой авторизации используйте email и API-токен. Храните токен на сервере. Для приложений с доступом от имени пользователя см. [OAuth 2.0](https://mrrefactoring.github.io/confluence.js/ru/guide/oauth2).

```ts
import { createV1Client, createV2Client, cql } from 'confluence.js';

const config = {
  host: 'https://example.atlassian.net',
  auth: {
    type: 'basic',
    email: process.env.CONFLUENCE_EMAIL!,
    apiToken: process.env.CONFLUENCE_TOKEN!,
  },
} as const;

const v1 = createV1Client(config);
const v2 = createV2Client(config);
const request = v2.page.getPages({ limit: 25 });
const first = await request;
for await (const page of request) console.log(page.title);
```

Первый запрос начинается при вызове метода. Для методов с типом `PaginatedResponse` оператор `await` возвращает первый ответ, а `for await` перебирает элементы со всех страниц. Повторный цикл использует тот же первый ответ и запрашивает следующие страницы заново. Для досрочной остановки используйте `break` или передайте `{ signal }` вторым аргументом.

## Поиск

```ts
await v1.search.searchByCQL({ cql: { type: 'page', space: 'ENG' } });

const query = cql.field('creator').eq(cql.currentUser())
  .and('space', 'in', ['ENG', 'DOCS'])
  .orderByDesc('lastModified');

await v1.search.searchByCQL({ cql: query });
```

Можно передать строку CQL или дерево с условиями `and`, `or`, `not`. Для поиска людей используйте `v1.search.searchUser`. [Руководство по CQL](https://mrrefactoring.github.io/confluence.js/ru/guide/cql).

## Data Center

```ts
import { createServerClient } from 'confluence.js';

const dc = createServerClient({
  host: 'https://wiki.example.com/confluence',
  auth: { type: 'bearer', token: process.env.CONFLUENCE_TOKEN! },
});

const spaces = await dc.space.getSpaces();
```

Включайте в адрес путь установки. [Таблица методов](https://mrrefactoring.github.io/confluence.js/ru/guide/dc-coverage) показывает различия 9.2 и 10.2 и покрытие тестами.

## Ошибки, проверки и обновления

При ошибке API клиент выбрасывает `ApiError`. Для повторных запросов используйте `withRetry` из `confluence.js/core`. По умолчанию несовпадение схемы вызывает `SchemaMismatchError`. Параметр `onSchemaMismatch` позволяет настроить обработку.

Импортируйте отдельные функции из `confluence.js/v1`, `confluence.js/v2` или `confluence.js/server`. Передавайте транспорт из `createClient` первым аргументом. Для моков используйте `paginatedResponse` из `confluence.js/tests`. Методы с пометкой `@experimental` могут меняться в минорных версиях.

[Миграция](./MIGRATION.md) · [Лицензия MIT](./LICENSE)
