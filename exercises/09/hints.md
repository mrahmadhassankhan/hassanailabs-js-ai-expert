# Exercise 9 hints

1. Wrap the worker in `new Promise((resolve, reject) => { ... })`. Inside, make
   `new Worker(file, { workerData: data })`, call `resolve` from `worker.once("message", ...)`, and pass `reject` to
   `worker.once("error", ...)`. Call `worker.terminate()` after the message, so the thread does not stay open.
2. `const size = Math.ceil(numbers.length / parts)`. Loop with `i += size`, and push
   `runInWorker(SUM_WORKER, numbers.slice(i, i + size))` into an array of promises. `await Promise.all(...)` gives
   the answers. Count the different `threadId` values with a `Set`.
3. `const run = promisify(execFile);` then `const { stdout } = await run("node", ["--version"]);` and return
   `stdout.trim()`.
