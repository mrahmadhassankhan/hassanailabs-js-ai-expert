// Checks exercise 4. Run: node check.js   (checks starter.js)
import { test } from "node:test";
import assert from "node:assert/strict";
import { load } from "../_check.js";

const { chunk, streamWords, firstN } = await load(import.meta.url);

test("chunk([1, 2, 3, 4, 5], 2) yields [1, 2], [3, 4], [5]", () => {
  assert.deepEqual([...chunk([1, 2, 3, 4, 5], 2)], [[1, 2], [3, 4], [5]]);
});
test("chunk is lazy: next() gives one piece at a time", () => {
  const it = chunk(["a", "b", "c"], 1);
  assert.equal(typeof it?.next, "function", "chunk did not return an iterator");
  assert.deepEqual(it.next(), { value: ["a"], done: false });
});
test("streamWords is an async generator you can use with for await", async () => {
  const it = streamWords("hello streamed world", 5);
  assert.equal(typeof it?.[Symbol.asyncIterator], "function", "streamWords must be an async function*");
  const words = [];
  for await (const w of it) words.push(w);
  assert.deepEqual(words, ["hello", "streamed", "world"]);
});
test("streamWords waits between words", async () => {
  const start = performance.now();
  if (typeof streamWords("a", 1)?.[Symbol.asyncIterator] !== "function") assert.fail("not an async generator yet");
  for await (const w of streamWords("a b c", 20));
  assert.ok(performance.now() - start >= 50, "the three words arrived without waiting");
});
test("firstN works with a generator that never ends", () => {
  // Acts like a generator that never ends, but stops with an error instead of filling the memory.
  function* forever() {
    for (let n = 1; n <= 10_000; n++) yield n;
    throw new Error("firstN read 10,000 values: it is trying to read the whole generator");
  }
  assert.deepEqual(firstN(forever(), 3), [1, 2, 3]);
});
