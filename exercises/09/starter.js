// Exercise 9: workers and child processes. Run: node check.js
import { Worker } from "node:worker_threads";

const SUM_WORKER = new URL("./sum-worker.js", import.meta.url);

// 1. runInWorker(file, data) starts a Worker with workerData = data.
//    It resolves with the first message from the worker, and rejects if the worker throws.
export function runInWorker(file, data) {
  return Promise.resolve(data); // TODO: a Worker, then wait for "message" or "error"
}

// 2. sumInParallel(numbers, parts) splits numbers into `parts` pieces and sums each piece in its own worker
//    (SUM_WORKER answers { sum, threadId }). Return { total, workers }: workers = how many threads helped.
export async function sumInParallel(numbers, parts = 4) {
  let total = 0;
  for (const n of numbers) total += n; // TODO: split, then runInWorker for each piece
  return { total, workers: 0 };
}

// 3. nodeVersion() runs `node --version` with execFile and returns the answer without the newline.
export async function nodeVersion() {
  return ""; // TODO: promisify(execFile) from node:util and node:child_process
}
