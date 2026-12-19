// Checks exercise 15. Run: node check.js   (checks starter.js)
import { test } from "node:test";
import assert from "node:assert/strict";
import { load } from "../_check.js";

const { retryDelay, TtlCache, toolResult, collect } = await load(import.meta.url);

test("retryDelay() doubles, and stops at 8000", () => {
  assert.deepEqual([0, 1, 2, 3, 4, 5].map((n) => retryDelay(n)), [500, 1000, 2000, 4000, 8000, 8000]);
});
test("retryDelay() uses Retry-After when it is given", () => {
  assert.equal(retryDelay(0, "3"), 3000);
});
test("TtlCache forgets values that are too old", () => {
  let time = 1000;
  const cache = new TtlCache(500, () => time);
  cache.set("q", "answer");
  time = 1400;
  assert.equal(cache.get("q"), "answer");
  time = 1500;
  assert.equal(cache.get("q"), undefined);
  assert.equal(cache.map.size, 0);
});
test("toolResult() waits for the tool and wraps the result", async () => {
  const tools = { add: async ({ a, b }) => ({ sum: a + b }) };
  const part = await toolResult({ name: "add", args: { a: 2, b: 3 } }, tools);
  assert.equal(part.functionResponse.response.sum, 5, "the tool is async, so await its result");
  assert.deepEqual(part, { functionResponse: { name: "add", response: { sum: 5 } } });
});
test("toolResult() reports an unknown tool", async () => {
  const part = await toolResult({ name: "pay", args: {} }, {});
  assert.deepEqual(part.functionResponse.response, { error: "Unknown tool: pay" });
});
test("collect() joins the text and keeps the last token count", async () => {
  async function* chunks() {
    for (const [i, text] of ["Hello ", "from ", "a stream"].entries()) {
      yield { candidates: [{ content: { parts: [{ text }] } }], usageMetadata: { totalTokenCount: i + 1 } };
    }
  }
  assert.deepEqual(await collect(chunks()), { text: "Hello from a stream", tokens: 3 });
});
