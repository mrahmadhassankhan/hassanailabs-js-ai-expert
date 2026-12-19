# Exercise 16 hints

1. Check the path first, then the method. A 405 response takes the header in its options:
   `Response.json(data, { status: 405, headers: { allow: "POST" } })`.
2. `await request.json()` throws on a body that is not JSON. Add `.catch(() => null)`, then read `body?.message`
   and check `typeof message === "string"` and `message.trim()`.
3. Put only the `env.ask` call inside `try`, and in `catch` return your own message with status 502. Log the real
   error with `console.error`, so you can still read it with `wrangler tail`.
