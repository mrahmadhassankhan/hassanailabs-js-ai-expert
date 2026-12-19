// Checks exercise 7. Run: node check.js   (checks starter.js)
import { test } from "node:test";
import assert from "node:assert/strict";
import { load } from "../_check.js";

const { formatTokens, ago, joinNames, countWords } = await load(import.meta.url);

test("formatTokens() uses compact notation", () => {
  assert.equal(formatTokens(1234), "1.2K");
  assert.equal(formatTokens(1500000), "1.5M");
  assert.equal(formatTokens(950), "950");
});
test("ago() picks seconds, minutes, hours or days", () => {
  assert.equal(ago(-30), "30 seconds ago");
  assert.equal(ago(-120), "2 minutes ago");
  assert.equal(ago(-7200), "2 hours ago");
});
test('ago(-86400) is "yesterday"', () => {
  assert.equal(ago(-86400), "yesterday");
});
test("joinNames() writes a list the way people do", () => {
  assert.equal(joinNames(["Ali", "Sara", "Zain"]), "Ali, Sara, and Zain");
  assert.equal(joinNames(["Ali", "Sara"]), "Ali and Sara");
});
test("countWords() skips spaces and punctuation", () => {
  assert.equal(countWords("Hello, world! How are you?"), 5);
  assert.equal(countWords("  two   words  "), 2);
});
