# Exercise 1 explained

JavaScript runs one thing at a time. The event loop picks the next job from a queue, runs it to the end, then empties
the microtask queue before it picks the next job. So in part 1, `C` prints first (plain code), then the two
microtasks in the order they were queued (`B`, then `D`), and last the timer task `A`.

`soon` uses `queueMicrotask`, which is the plain way to say "right after the current code". A promise works too:
`Promise.resolve().then(fn)`.

`sumInChunks` would block everything if it added a million numbers in one go. Awaiting `setImmediate` from
`node:timers/promises` hands control back to the event loop, which runs any timers and input that are waiting, then
continues the loop. The check proves it: its timer runs before the sum is finished.

Another way, in any JavaScript runtime:

```js
if ((i + 1) % size === 0) await new Promise((resolve) => setTimeout(resolve, 0));
```

`setTimeout` gives a slower turn (timers are clamped to at least 1 ms), so `setImmediate` is the better choice in Node.
