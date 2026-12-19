# Exercise 6 explained

A **Proxy** stands in front of an object. Every operation on the proxy (read, write, delete, `in`, call, `new`)
first goes to a **trap** with the same name in the handler. If the handler has no trap for it, the operation goes
straight through to the target.

**Reflect** has one method for every trap, with the same arguments. `Reflect.get(target, prop, receiver)` does
exactly what a normal read would do. That makes it the safe way to say "now do the normal thing" inside a trap.

- `readOnly`: the `set` and `deleteProperty` traps say no by returning `false`. In strict mode (every module) that
  becomes a `TypeError`, and the target never changes.
- `withDefault`: `prop in target` tells a missing key from a key whose value is `0` or `""`.
- `countCalls`: a function proxy has an `apply` trap for calls. The counter lives in a closure, and the `get` trap
  shows it as if it were a property.

Another way for `readOnly`, without a Proxy: `Object.freeze(object)`. But freeze changes the object itself, while
the proxy leaves the original free for code that is allowed to change it. And in a module, writing to a frozen
object also throws a `TypeError`.
