// Checks exercise 10. Run: node check.js   (checks starter.js)
import { test } from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { load } from "../_check.js";

const { formatEvent, parseEvents, startChat } = await load(import.meta.url);

test("formatEvent() writes event, id and data lines, and ends with an empty line", () => {
  assert.equal(formatEvent({ event: "token", id: 7, data: "Hi" }), "event: token\nid: 7\ndata: Hi\n\n");
});
test("formatEvent() sends objects as JSON and splits lines of data", () => {
  assert.equal(formatEvent({ data: { done: true } }), 'data: {"done":true}\n\n');
  assert.equal(formatEvent({ data: "a\nb" }), "data: a\ndata: b\n\n");
});
test("parseEvents() reads names and data", () => {
  const text = "data: Hello\n\nevent: done\ndata: bye\n\n";
  assert.deepEqual(parseEvents(text), [
    { event: "message", data: "Hello" },
    { event: "done", data: "bye" },
  ]);
});
test("parseEvents() joins several data lines with a newline", () => {
  assert.deepEqual(parseEvents("data: a\ndata: b\n\n"), [{ event: "message", data: "a\nb" }]);
});
test("startChat() sends a message to the other client, and not back to the sender", async () => {
  const server = startChat(3110);
  const a = new WebSocket("ws://localhost:3110");
  const b = new WebSocket("ws://localhost:3110");
  await Promise.all([once(a, "open"), once(b, "open")]);
  const gotByA = [];
  a.addEventListener("message", (event) => gotByA.push(event.data));
  const received = new Promise((resolve) => b.addEventListener("message", (event) => resolve(event.data)));
  a.send("hi from a");
  const winner = await Promise.race([received, new Promise((r) => setTimeout(() => r("(nothing)"), 1000))]);
  await new Promise((r) => setTimeout(r, 100));
  a.close();
  b.close();
  server.close();
  assert.equal(winner, "hi from a", "b did not get the message");
  assert.deepEqual(gotByA, [], "the sender got its own message back");
});
