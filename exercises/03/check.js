// Checks exercise 3. Run: node check.js   (checks starter.js)
import { test } from "node:test";
import assert from "node:assert/strict";
import { load } from "../_check.js";

const { timeIt, hasDuplicates, memoize } = await load(import.meta.url);

test("timeIt gives back the result of fn", () => {
  assert.equal(timeIt(() => 6 * 7).result, 42);
});
test("timeIt measures a 30 ms job as about 30 ms", () => {
  const { ms } = timeIt(() => { const end = Date.now() + 30; while (Date.now() < end) {} });
  assert.ok(ms >= 25 && ms < 1000, `expected about 30 ms, but got ${ms}`);
});
test("hasDuplicates finds a repeated value", () => {
  assert.equal(hasDuplicates([3, 1, 4, 1, 5]), true);
  assert.equal(hasDuplicates(["a", "b", "c"]), false);
});
test("hasDuplicates checks 40,000 different items in under 50 ms", () => {
  const list = Array.from({ length: 40_000 }, (_, i) => i);
  const start = performance.now();
  hasDuplicates(list);
  const ms = performance.now() - start;
  assert.ok(ms < 50, `it took ${Math.round(ms)} ms: compare less, remember more`);
});
test("memoize runs fn only once for the same argument", () => {
  let runs = 0;
  const square = memoize((n) => { runs++; return n * n; });
  assert.deepEqual([square(4), square(4), square(5)], [16, 16, 25]);
  assert.equal(runs, 2, `fn ran ${runs} times for 3 calls with 2 different arguments`);
});
