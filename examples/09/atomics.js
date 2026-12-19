import { Worker } from "node:worker_threads";

const shared = new SharedArrayBuffer(8);   // memory that every thread can see
const counters = new Int32Array(shared);   // [plain, atomic]

const code = `
  const { workerData } = require("node:worker_threads");
  const counters = new Int32Array(workerData);
  for (let i = 0; i < 1_000_000; i++) {
    counters[0]++;                 // read, add, write: another thread can step in between
    Atomics.add(counters, 1, 1);   // one step that cannot be interrupted
  }`;
const workers = Array.from({ length: 4 }, () => new Worker(code, { eval: true, workerData: shared }));
await Promise.all(workers.map((w) => new Promise((resolve) => w.on("exit", resolve))));

console.log("expected:", 4_000_000, "plain:", counters[0], "atomic:", Atomics.load(counters, 1));
