# Query reference

| Field | Value | Operators |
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

## Functions

- `currentUser()` returns account
- `startOfDay(increment?)` returns date
- `startOfWeek(increment?)` returns date
- `startOfMonth(increment?)` returns date
- `startOfYear(increment?)` returns date
- `endOfDay(increment?)` returns date
- `endOfWeek(increment?)` returns date
- `endOfMonth(increment?)` returns date
- `endOfYear(increment?)` returns date
- `favouriteSpaces()` returns spaces
- `recentlyViewedSpaces(limit)` returns spaces
- `recentlyViewedContent(limit, offset)` returns ids
