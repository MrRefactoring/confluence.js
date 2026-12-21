# Справочник CQL

| Поле | Значение | Операторы |
| --- | --- | --- |
| ancestor | id | eq, ne, in, notIn |
| content | id | eq, ne, in, notIn |
| id | id | eq, ne, in, notIn |
| parent | id | eq, ne, in, notIn |
| created | date | eq, ne, gt, gte, lt, lte |
| lastModified | date | eq, ne, gt, gte, lt, lte |
| creator | account | eq, ne, in, notIn |
| contributor | account | eq, ne, in, notIn |
| favourite | account | eq, ne, in, notIn |
| mention | account | eq, ne, in, notIn |
| owner | account | eq, ne, in, notIn |
| watcher | account | eq, ne, in, notIn |
| fileExtension | string | eq, ne, in, notIn |
| label | string | eq, ne, in, notIn |
| macro | string | eq, ne, in, notIn |
| pageStatus | string | eq, ne, in, notIn |
| subtype | string | eq, ne, in, notIn |
| type | kind | eq, ne, in, notIn |
| space | space | eq, ne, in, notIn |
| text | string | contains, notContains |
| title | string | eq, ne, contains, notContains |
| user | account | eq, ne, in, notIn |
| user.accountid | account | eq, ne, in, notIn |
| user.userkey | account | eq, ne, in, notIn |
| user.fullname | string | contains, notContains |

## Функции

- `currentUser()` возвращает account
- `startOfDay(increment?)` возвращает date
- `startOfWeek(increment?)` возвращает date
- `startOfMonth(increment?)` возвращает date
- `startOfYear(increment?)` возвращает date
- `endOfDay(increment?)` возвращает date
- `endOfWeek(increment?)` возвращает date
- `endOfMonth(increment?)` возвращает date
- `endOfYear(increment?)` возвращает date
- `favouriteSpaces()` возвращает spaces
- `recentlyViewedSpaces(limit)` возвращает spaces
- `recentlyViewedContent(limit, offset)` возвращает ids
