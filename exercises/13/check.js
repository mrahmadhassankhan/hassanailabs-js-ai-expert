// Checks exercise 13. Run: node check.js   (checks starter.js)
import { test } from "node:test";
import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { load } from "../_check.js";

const { memoize, compose, toText, nextEvent } = await load(import.meta.url);

test("memoize() runs fn once for the same arguments", () => {
  let calls = 0;
  const square = memoize((n) => {
    calls += 1;
    return n * n;
  });
  assert.deepEqual([square(4), square(4), square(5)], [16, 16, 25]);
  assert.equal(calls, 2);
});
test("compose() runs the steps in order, around next()", async () => {
  const seen = [];
  const step = (name) => async (ctx, next) => {
    seen.push(`${name} in`);
    await next();
    seen.push(`${name} out`);
  };
  await compose([step("a"), step("b")])({});
  assert.deepEqual(seen, ["a in", "b in", "b out", "a out"]);
});
test("compose() stops when a step does not call next()", async () => {
  const ctx = {};
  await compose([async (c) => (c.status = 401), async (c) => (c.status = 200)])(ctx);
  assert.equal(ctx.status, 401);
});
test("toText() reads both shapes", () => {
  const gemini = { candidates: [{ content: { parts: [{ text: "Hi " }, { text: "there" }] } }] };
  assert.equal(toText(gemini), "Hi there");
  assert.equal(toText({ choices: [{ message: { content: "Hello" } }] }), "Hello");
});
test("nextEvent() gives the value of the next event", async () => {
  const emitter = new EventEmitter();
  setTimeout(() => emitter.emit("done", { tokens: 7 }), 10);
  assert.deepEqual(await nextEvent(emitter, "done"), { tokens: 7 });
});
