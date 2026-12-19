// Checks exercise 1. Run: node check.js   (checks starter.js)
import { test } from "node:test";
import assert from "node:assert/strict";
import { load } from "../_check.js";

const { predicted, soon, sumInChunks } = await load(import.meta.url);

test("predicted is the real order of A, B, C and D", () => {
  assert.deepEqual(predicted, ["C", "B", "D", "A"]);
});
test("soon(fn) runs fn after the current code but before a timer", async () => {
  const seen = [];
  setTimeout(() => seen.push("timer"), 0);
  soon(() => seen.push("soon"));
  seen.push("now");
  await new Promise((r) => setTimeout(r, 5));
  assert.deepEqual(seen, ["now", "soon", "timer"]);
});
test("sumInChunks([1..10], 3) gives 55", async () => {
  assert.equal(await sumInChunks([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 3), 55);
});
test("sumInChunks lets a timer run before it finishes", async () => {
  let timerRan = false;
  setTimeout(() => (timerRan = true), 0);
  const numbers = Array.from({ length: 50_000 }, () => 1);
  const total = await sumInChunks(numbers, 1000);
  assert.equal(total, 50_000);
  assert.ok(timerRan, "the timer never ran: sumInChunks did not give the event loop a turn");
});
