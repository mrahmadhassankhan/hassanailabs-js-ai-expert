// Exercise 9: workers and child processes. Run: node check.js solution.js
import { Worker } from "node:worker_threads";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const SUM_WORKER = new URL("./sum-worker.js", import.meta.url);

// 1. runInWorker(file, data) starts a Worker with workerData = data.
//    It resolves with the first message from the worker, and rejects if the worker throws.
export function runInWorker(file, data) {
  return new Promise((resolve, reject) => {
    const worker = new Worker(file, { workerData: data });
    worker.once("message", (message) => {
      resolve(message);
      worker.terminate();
    });
    worker.once("error", reject);
  });
}

// 2. sumInParallel(numbers, parts) splits numbers into `parts` pieces and sums each piece in its own worker
//    (SUM_WORKER answers { sum, threadId }). Return { total, workers }: workers = how many threads helped.
export async function sumInParallel(numbers, parts = 4) {
  const size = Math.ceil(numbers.length / parts);
  const jobs = [];
  for (let i = 0; i < numbers.length; i += size) {
    jobs.push(runInWorker(SUM_WORKER, numbers.slice(i, i + size)));
  }
  const results = await Promise.all(jobs);
  const total = results.reduce((sum, result) => sum + result.sum, 0);
  return { total, workers: new Set(results.map((result) => result.threadId)).size };
}

// 3. nodeVersion() runs `node --version` with execFile and returns the answer without the newline.
const run = promisify(execFile);
export async function nodeVersion() {
  const { stdout } = await run("node", ["--version"]);
  return stdout.trim();
}
