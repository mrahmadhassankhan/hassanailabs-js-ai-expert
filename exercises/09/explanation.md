# Exercise 9 explained

JavaScript runs your code on one thread. A **Worker** is a second JavaScript thread with its own event loop and its
own memory. You talk to it with messages: `workerData` on the way in, `postMessage` on the way out. Messages are
copied with the structured clone algorithm, so functions cannot be sent.

- `runInWorker` turns the worker's events into a promise: the same idea as wrapping any callback API in a
  promise.
- `sumInParallel` splits the work and runs the pieces at the same time. With 4 cores, 4 workers can really run in
  parallel. For a tiny sum like this, starting the workers costs more than it saves: workers pay off for heavy CPU
  work, like resizing images or counting tokens in a big document.
- `execFile` runs another program **without a shell**, so each argument is passed as it is. That makes it the safe
  choice (lesson 14 shows why `exec` with a string is dangerous).

Another way for `runInWorker`, with `once` from `node:events`:

```js
import { once } from "node:events";
export async function runInWorker(file, data) {
  const worker = new Worker(file, { workerData: data });
  const [message] = await once(worker, "message"); // once() rejects on an "error" event
  await worker.terminate();
  return message;
}
```
