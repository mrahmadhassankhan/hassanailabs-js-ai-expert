# Exercise 13 hints

1. Keep a `Map` outside the returned function. Use `JSON.stringify(args)` as the key: if the map does not have it,
   call `fn(...args)` and store the result. Then return what is stored.
2. Write a small function `run(i)` that calls `steps[i](ctx, () => run(i + 1))`, and stops when `i` reaches
   `steps.length`. Start it with `run(0)`.
3. A Gemini reply has a `candidates` property. Check for it first, then join the `text` of every part.
4. `once(emitter, name)` returns a promise for an array of the event's arguments. Return the first one.
