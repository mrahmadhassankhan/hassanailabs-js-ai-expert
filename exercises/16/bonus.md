# Bonus exercise 16: a rate limit per visitor

Wrap the solution's Worker so each visitor gets a token bucket from lesson 15: three requests at once, then one
more each second. Cloudflare puts the visitor's IP address in the `cf-connecting-ip` header. An empty bucket
answers 429 with a `Retry-After` header. A solution is in `bonus-solution.js`.

The `Map` of buckets lives inside one running copy of the Worker. Cloudflare runs many copies around the world,
so a limit for everyone needs shared state: a Durable Object, or Cloudflare's rate limiting binding.
