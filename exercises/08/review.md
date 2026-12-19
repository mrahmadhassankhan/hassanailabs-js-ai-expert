# Review: lessons 5 to 8

Try each question before you read the answer.

1. **Why does a `Symbol` key not show up in `JSON.stringify`?**
   Symbol keys are skipped by `JSON.stringify`, `Object.keys` and `for...in`. Only `Object.getOwnPropertySymbols`
   and `Reflect.ownKeys` see them.
2. **When should you use a `WeakMap` instead of a `Map`?**
   When the keys are objects and the entries should disappear when the objects are no longer used, for example
   data you attach to a request object.
3. **What does a Proxy trap do, and why do we call `Reflect` inside it?**
   A trap runs first for one kind of operation (read, write, `in`, call...). `Reflect` then does the normal
   operation, with the same arguments, so the proxy still behaves like the object.
4. **Why should you store times in UTC?**
   UTC is the same everywhere. Turn it into a local time zone only when you show it to a person, with
   `Intl.DateTimeFormat` or Temporal.
5. **Why read a big file with a stream instead of `readFile`?**
   `readFile` loads the whole file into memory. A stream reads a chunk at a time, so memory stays small and work
   starts at once.
