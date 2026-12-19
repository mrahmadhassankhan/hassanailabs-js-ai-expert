// Checks exercise 9. Run: node check.js   (checks starter.js)
import { test } from "node:test";
import assert from "node:assert/strict";
import { load } from "../_check.js";

const { runInWorker, sumInParallel, nodeVersion } = await load(import.meta.url);
const here = (file) => new URL(`./${file}`, import.meta.url);

test("runInWorker() really runs the file in a worker (double-worker answers 42 for 21)", async () => {
  assert.equal(await runInWorker(here("double-worker.js"), 21), 42);
});
test("runInWorker() rejects when the worker throws", async () => {
  await assert.rejects(runInWorker(here("fail-worker.js"), 1), /failed on purpose/);
});
test("sumInParallel() adds 1 to 1000 correctly", async () => {
  const numbers = Array.from({ length: 1000 }, (_, i) => i + 1);
  const { total } = await sumInParallel(numbers, 4);
  assert.equal(total, 500500);
});
test("sumInParallel() uses 4 different worker threads", async () => {
  const numbers = Array.from({ length: 1000 }, (_, i) => i + 1);
  const { workers } = await sumInParallel(numbers, 4);
  assert.equal(workers, 4);
});
test("nodeVersion() returns the same version as process.version", async () => {
  assert.equal(await nodeVersion(), process.version);
});
