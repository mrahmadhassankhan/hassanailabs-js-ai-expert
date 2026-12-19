# Exercise 15 hints

1. Check `retryAfter !== undefined` first, and turn it into a number of ms with `Number(retryAfter) * 1000`.
   Otherwise use `Math.min(500 * 2 ** attempt, 8000)`.
2. In `set`, store `{ value, expires: this.now() + this.ttlMs }`. In `get`, compare `expires` with `this.now()`:
   when the time has come, delete the key and return `undefined`.
3. Look up `tools[call.name]` first. If it is missing, the response is the error object. If it is there,
   `await` it, because a tool may be async.
4. Use `+=` instead of `=`, join every part's `text`, and keep `chunk.usageMetadata?.totalTokenCount`.
