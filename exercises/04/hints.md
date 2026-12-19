# Exercise 4 hints

1. Loop `for (let i = 0; i < list.length; i += size)` and `yield list.slice(i, i + size);`. A `function*` returns
   an iterator; each `yield` hands out one value and pauses.
2. Change the line to `export async function* streamWords(text, ms)`. Inside, loop over the words, `await` a timer
   (`import { setTimeout as sleep } from "node:timers/promises"`), then `yield` the word.
3. `[...iterable]` reads the whole thing, so a generator that never ends hangs. Iterator helpers are lazy:
   `Iterator.from(iterable).take(n).toArray()`. Or loop with `for...of`, push, and `break` once you have `n`.
