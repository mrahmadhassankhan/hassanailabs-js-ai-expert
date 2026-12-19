# Exercise 5 hints

1. `Symbol("hidden")` makes a new symbol whose description is `"hidden"`. Symbol keys are skipped by `Object.keys`
   and `JSON.stringify`, so nothing else needs to change.
2. Change `new Map()` to `new WeakMap()`. A WeakMap only takes objects as keys, and lets them be garbage collected.
3. Start with `let result = 1n;`. A BigInt and a Number cannot be mixed, so the loop counter must be a BigInt too:
   `for (let i = 2n; i <= BigInt(n); i++)`.
