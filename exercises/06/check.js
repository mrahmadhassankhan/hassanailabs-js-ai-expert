// Checks exercise 6. Run: node check.js   (checks starter.js)
import { test } from "node:test";
import assert from "node:assert/strict";
import { load } from "../_check.js";

const { readOnly, withDefault, countCalls } = await load(import.meta.url);

test("readOnly() can be read", () => {
  assert.equal(readOnly({ model: "gemini" }).model, "gemini");
});
test("readOnly() throws a TypeError on write and delete, and the object stays the same", () => {
  const settings = { model: "gemini" };
  const locked = readOnly(settings);
  assert.throws(() => { locked.model = "other"; }, TypeError, "writing did not throw");
  assert.throws(() => { delete locked.model; }, TypeError, "deleting did not throw");
  assert.deepEqual(settings, { model: "gemini" });
});
test("withDefault() gives the fallback for missing keys only", () => {
  const counts = withDefault({ hello: 2, zero: 0 }, 0);
  assert.equal(counts.hello, 2);
  assert.equal(counts.zero, 0);
  assert.equal(counts.missing, 0);
});
test("countCalls() still returns what fn returns", () => {
  const double = countCalls((x) => x * 2);
  assert.equal(double(21), 42);
});
test("countCalls() counts the calls in .calls", () => {
  const hello = countCalls(() => "hi");
  hello();
  hello();
  hello();
  assert.equal(hello.calls, 3);
});
