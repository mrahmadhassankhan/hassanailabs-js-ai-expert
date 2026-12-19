import { Worker } from "node:worker_threads";

const flag = new Int32Array(new SharedArrayBuffer(4));
new Worker(`
  const { workerData } = require("node:worker_threads");
  const flag = new Int32Array(workerData);
  setTimeout(() => { Atomics.store(flag, 0, 1); Atomics.notify(flag, 0); }, 100);
`, { eval: true, workerData: flag.buffer });

const { async, value } = Atomics.waitAsync(flag, 0, 0); // wait while slot 0 is still 0
console.log("waiting, without blocking the main thread:", async);
console.log("woken up:", await value, "flag is now", flag[0]);
