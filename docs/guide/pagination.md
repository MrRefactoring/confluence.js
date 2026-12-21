# Pagination

Methods that return `PaginatedResponse` start the first request immediately. Use `await` for its metadata or `for await` for individual items. Each loop reuses the first response and fetches later pages independently. Concurrent edits can change the results. Use `break` to stop before the next request or `controller.abort()` to cancel. For custom envelopes use `paginate` with `fetchPage`, `getItems`, `initialParameters` and `getNextParameters`.

```ts
const controller = new AbortController()
const request = client.page.getPages({ limit: 25 }, { signal: controller.signal })
const first = await request
for await (const page of request) {
  console.log(page.title)
  if (page.title === 'Architecture') break
}
```
