# Exercise 16 explained

A Worker is a function from a `Request` to a `Response`. That makes it easy to test: build a `new Request` in
Node, call `fetch`, and look at what comes back. No server, no network and no Cloudflare account are needed.

1. **404 and 405.** Check the path, then the method. The `Allow` header tells the caller which method works.
2. **400.** Never trust a body. It can be missing, not JSON, or JSON with the wrong type. `.catch(() => null)`
   turns the first two into `null`, and one `typeof` check covers the rest.
3. **200.** `env.ask` is dependency injection from lesson 13: in production it calls Gemini with the secret
   key, and in the check it is a fake that echoes.
4. **502.** An error message can hold secrets, a stack, or the upstream URL. Log it for yourself, and give the
   user a short, safe message. This is lesson 14's rule: errors leak.

Another way: put each route in an object, `const routes = { "/health": health, "/api/chat": chat }`, and look up
`routes[url.pathname]`. That is the strategy pattern from lesson 13, and it scales to many routes.
