# Exercise 3 hints

1. `const start = performance.now();` before `fn()`, then `const ms = performance.now() - start;` after it.
   `performance` is a global in Node and in browsers.
2. Walk the list once. Keep a `Set` of values you have seen. If `seen.has(value)` is already true, you found a
   duplicate; otherwise `seen.add(value)`.
3. Make `const answers = new Map();` inside `memoize`, outside the returned function, so it stays between calls.
   In the returned function: if the Map has no answer for `arg`, call `fn(arg)` and store it. Then return the stored
   answer.
