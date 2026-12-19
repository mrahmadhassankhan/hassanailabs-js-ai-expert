# Exercise 2 hints

1. A `Map` remembers the order keys were added. `items.keys().next().value` is the oldest key. Delete it when
   `items.size > max`.
2. `emitter.off("message", fn)` removes exactly the function you added with `on`. That is why you must keep the same
   `fn`, not a new arrow function.
3. `setInterval` returns an id. Store it in a `const`, and return `() => clearInterval(id)`.
