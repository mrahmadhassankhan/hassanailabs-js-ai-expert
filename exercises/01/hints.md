# Exercise 1 hints

1. Plain code runs first, all of it. Then every microtask (promise `then` and `queueMicrotask`, in the order they
   were queued). Only then the next task, such as a `setTimeout` callback.
2. `queueMicrotask(fn)` puts `fn` in the microtask queue. That is the whole fix for `soon`.
3. For `sumInChunks`: `import { setImmediate as nextTurn } from "node:timers/promises";` at the top, then inside the
   loop `if ((i + 1) % size === 0) await nextTurn();`. `await` on a promise from `setImmediate` pauses the function
   until the event loop has handled the waiting tasks.
