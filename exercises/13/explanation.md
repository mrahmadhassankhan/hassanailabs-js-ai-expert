# Exercise 13 explained

Each function is one pattern from the lesson.

1. **Decorator.** `memoize` takes a function and returns a new function with extra behaviour (a cache) and the
   same way of calling it. The cache lives in a closure, so each memoized function has its own.
2. **Middleware.** `run(i)` calls step `i` and gives it `next`, which is simply `run(i + 1)`. Code after
   `await next()` runs on the way back out, which is why the order is `a in, b in, b out, a out`. A step that
   never calls `next()` ends the chain.
3. **Adapter.** The rest of the app only ever sees a string. When a third service comes along, you add one
   more branch here, and nothing else changes.
4. **Observer.** An `EventEmitter` calls its listeners. `once` turns "the next time this event happens" into a
   promise you can `await`.

Another way for part 2, with a loop that builds the chain from the end:

```js
export function compose(steps) {
  return (ctx) => steps.reduceRight((next, step) => () => step(ctx, next), async () => {})();
}
```
