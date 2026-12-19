import { Worker } from "node:worker_threads";
import { once } from "node:events";
import { fib } from "./fib.js";

let ticks = 0;
const ticker = setInterval(() => ticks++, 10); // counts while the main thread is free

fib(35);                                       // on the main thread: it blocks
console.log("main thread: ticks during fib =", ticks);

ticks = 0;
const worker = new Worker(new URL("./fib-worker.js", import.meta.url), { workerData: 35 });
const [result] = await once(worker, "message"); // on another thread: main stays free
console.log("worker: fib(35) =", result, "and ticks during it =", ticks);
clearInterval(ticker);
