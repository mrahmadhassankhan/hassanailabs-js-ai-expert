# Exercise 4 explained

An **iterator** is any object with a `next()` method that returns `{ value, done }`. An **iterable** has a
`[Symbol.iterator]()` method that returns an iterator, and that is what `for...of` and `...` use.

A **generator** (`function*`) writes the iterator for you. Each `yield` gives one value and freezes the function
until the next `next()`. That is why `chunk` makes pieces only when they are asked for, and why `firstN` can take from
a generator that never ends: nothing is computed ahead.

An **async generator** (`async function*`) can `await` between its `yield`s. You read it with `for await...of`.
Streamed AI answers arrive exactly like this, one piece at a time, so the next lessons use the same shape.

Another way to write `firstN`, without iterator helpers:

```js
export function firstN(iterable, n) {
  const out = [];
  if (n <= 0) return out;
  for (const value of iterable) {
    out.push(value);
    if (out.length === n) break; // break also calls the generator's return()
  }
  return out;
}
```
