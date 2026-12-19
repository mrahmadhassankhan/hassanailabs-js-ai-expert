// Checks exercise 16. Run: node check.js   (checks starter.js)
import { test } from "node:test";
import assert from "node:assert/strict";
import { load } from "../_check.js";

const { default: worker } = await load(import.meta.url);

const asked = [];
const env = {
  ask: async (message) => {
    asked.push(message);
    if (message === "break") throw new Error("upstream failed, key=secret-123");
    return `echo: ${message}`;
  },
};
async function call(path, init) {
  const response = await worker.fetch(new Request(`http://localhost${path}`, init), env);
  return { status: response.status, allow: response.headers.get("allow"), body: await response.json() };
}
const post = (body) => ({ method: "POST", body });

test("GET /health says ok", async () => {
  assert.deepEqual(await call("/health"), { status: 200, allow: null, body: { ok: true } });
});
test("an unknown path gives 404", async () => {
  const result = await call("/admin");
  assert.equal(result.status, 404);
  assert.deepEqual(result.body, { error: "Not found" });
});
test("GET /api/chat gives 405 with an Allow header", async () => {
  const result = await call("/api/chat");
  assert.equal(result.status, 405);
  assert.equal(result.allow, "POST", "the 405 needs an Allow: POST header");
  assert.deepEqual(result.body, { error: "Use POST" });
});
test("a missing or empty message gives 400", async () => {
  for (const body of ["{}", "not json", JSON.stringify({ message: "   " }), JSON.stringify({ message: 42 })]) {
    const result = await call("/api/chat", post(body));
    assert.equal(result.status, 400, `body ${body} should give 400`);
    assert.deepEqual(result.body, { error: "message is required" });
  }
});
test("a good message gives the model's reply", async () => {
  asked.length = 0;
  const result = await call("/api/chat", post(JSON.stringify({ message: "hi" })));
  assert.equal(result.status, 200);
  assert.deepEqual(result.body, { reply: "echo: hi" });
  assert.deepEqual(asked, ["hi"]);
});
test("a failing model gives 502, and hides the real error", async () => {
  const original = console.error;
  console.error = () => {}; // keep the check output clean
  try {
    const result = await call("/api/chat", post(JSON.stringify({ message: "break" })));
    assert.equal(result.status, 502);
    assert.deepEqual(result.body, { error: "The model is not available" });
  } finally {
    console.error = original;
  }
});
