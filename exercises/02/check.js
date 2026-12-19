// Checks exercise 2. Run: node check.js   (checks starter.js)
import { test, after } from "node:test";
import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { load } from "../_check.js";

const { createCache, subscribe, startPolling } = await load(import.meta.url);

// Clears any interval that is still running when the checks end, so a missing stop cannot hang the check.
const intervals = [];
const realSetInterval = globalThis.setInterval;
globalThis.setInterval = (...args) => {
  const id = realSetInterval(...args);
  intervals.push(id);
  return id;
};
after(() => intervals.forEach((id) => clearInterval(id)));

test("createCache(3) never holds more than 3 items", () => {
  const cache = createCache(3);
  for (const key of ["a", "b", "c", "d", "e"]) cache.set(key, key.toUpperCase());
  assert.equal(cache.size(), 3);
});
test("createCache forgets the oldest items first", () => {
  const cache = createCache(2);
  cache.set("a", 1); cache.set("b", 2); cache.set("c", 3);
  assert.equal(cache.get("a"), undefined, 'the oldest item, "a", is still in the cache');
  assert.deepEqual([cache.get("b"), cache.get("c")], [2, 3]);
});
test("the function from subscribe removes the listener", () => {
  const chat = new EventEmitter();
  const stop = subscribe(chat, () => {});
  assert.equal(chat.listenerCount("message"), 1);
  stop();
  assert.equal(chat.listenerCount("message"), 0, "after stop() there is still a listener");
});
test("the function from startPolling stops the calls", async () => {
  let calls = 0;
  const stop = startPolling(() => calls++, 5);
  await new Promise((r) => setTimeout(r, 30));
  stop();
  const before = calls;
  await new Promise((r) => setTimeout(r, 30));
  assert.ok(before > 0, "fn was never called");
  assert.equal(calls, before, "fn was still called after stop()");
});
