# Exercise 5 explained

A **Symbol** is a value that is equal only to itself. Used as a key, it never clashes with a key someone else picked,
and the usual tools (`Object.keys`, `for...in`, `JSON.stringify`) skip it. That makes it good for adding a hidden
marker to an object you did not create. (It is hidden, not secret: `Object.getOwnPropertySymbols` still finds it.)

A **WeakMap** holds its keys weakly: an entry does not keep its key object alive. When nothing else reaches the
object, the entry disappears with it. That is why it only accepts objects as keys, and why it has no `size` and
cannot be looped over. It is the standard way to attach data to objects without leaks.

A **BigInt** is a whole number of any size. Normal numbers are exact only up to `Number.MAX_SAFE_INTEGER` (about 9
quadrillion), and 25 factorial is far bigger. Every value in the sum must be a BigInt (`1n`, `2n`, `BigInt(n)`),
because mixing BigInt and Number throws a `TypeError`.

Another way for `factorial`, with recursion:

```js
export const factorial = (n) => (n <= 1 ? 1n : BigInt(n) * factorial(n - 1));
```
