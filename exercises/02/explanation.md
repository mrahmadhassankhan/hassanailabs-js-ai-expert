# Exercise 2 explained

The garbage collector frees a value when nothing can reach it any more. All three bugs keep values reachable for ever:

- The cache is a `Map` that lives as long as the program, so every item in it stays. Limiting its size, and deleting
  the oldest key, keeps memory flat. A `Map` keeps insertion order, so the first key is the oldest.
- A listener is a function that the emitter holds in its list. Every variable that function uses stays alive too.
  `off` (also called `removeListener`) takes it out of the list.
- An interval runs until it is cleared, and its callback stays reachable for as long as it runs. `clearInterval` with
  the saved id ends it.

Another way for part 2: Node's `on` with an `AbortSignal`, from lesson 8 of the Intermediate course:

```js
const controller = new AbortController();
emitter.on("message", fn, { signal: controller.signal }); // only for EventTarget-style APIs
```

For a plain `EventEmitter`, `off` is the simple and clear choice.
