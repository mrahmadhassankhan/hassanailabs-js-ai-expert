// Checks exercise 5. Run: node check.js   (checks starter.js)
import { test } from "node:test";
import assert from "node:assert/strict";
import { load } from "../_check.js";

const { HIDDEN, tagged, remember, recall, factorial } = await load(import.meta.url);

test('HIDDEN is a Symbol with the description "hidden"', () => {
  assert.equal(typeof HIDDEN, "symbol");
  assert.equal(HIDDEN.description, "hidden");
});
test("tagged() hides its key from Object.keys and JSON", () => {
  const user = tagged({ name: "Sara" });
  assert.equal(user[HIDDEN], true);
  assert.deepEqual(Object.keys(user), ["name"]);
  assert.equal(JSON.stringify(user), '{"name":"Sara"}');
});
test("remember and recall store a note about an object", () => {
  const chat = {};
  remember(chat, "first chat");
  assert.equal(recall(chat), "first chat");
});
test("remember does not accept a string as the key (a WeakMap needs objects)", () => {
  assert.throws(() => remember("not an object", "note"), TypeError, "a plain Map accepted a string: use a WeakMap");
});
test("factorial(25) is exactly 15511210043330985984000000n", () => {
  assert.equal(factorial(25), 15511210043330985984000000n);
});
