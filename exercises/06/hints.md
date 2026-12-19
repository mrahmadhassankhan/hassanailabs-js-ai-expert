# Exercise 6 hints

1. `new Proxy(object, { set: () => false, deleteProperty: () => false })`. Lessons run as modules, which are in
   strict mode, so a trap that returns `false` makes JavaScript throw a `TypeError` for you.
2. A get trap gets `(target, prop, receiver)`. Check `prop in target`. If it is there, return
   `Reflect.get(target, prop, receiver)`; if not, return `fallback`. Do not use `target[prop] || fallback`: that
   breaks for a real value of `0`.
3. Wrap `fn` in a Proxy with two traps. `apply(target, thisArg, args)` adds one to `calls` and returns
   `Reflect.apply(target, thisArg, args)`. `get` returns `calls` when `prop === "calls"`, and `Reflect.get(...)` for
   anything else.
