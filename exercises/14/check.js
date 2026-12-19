// Checks exercise 14. Run: node check.js   (checks starter.js)
import { test } from "node:test";
import assert from "node:assert/strict";
import { load } from "../_check.js";

process.removeAllListeners("warning"); // hide the "SQLite is experimental" warning
const { DatabaseSync } = await import("node:sqlite");
const { findUser, safeLink, safeMerge, sameToken } = await load(import.meta.url);

const db = new DatabaseSync(":memory:");
db.exec("CREATE TABLE users (name TEXT, email TEXT)");
for (const name of ["sara", "ali", "o'brien"]) {
  db.prepare("INSERT INTO users VALUES (?, ?)").run(name, `${name}@example.com`);
}

test("findUser() finds a name, even one with a quote", () => {
  assert.equal(findUser(db, "sara").length, 1);
  assert.equal(findUser(db, "o'brien").length, 1);
});
test("findUser() is not fooled by injection", () => {
  assert.equal(findUser(db, "x' OR '1'='1").length, 0);
});
test("safeLink() allows only http and https", () => {
  assert.equal(safeLink("https://example.com/a"), "https://example.com/a");
  assert.equal(safeLink("javascript:alert(1)"), "#");
  assert.equal(safeLink(" JavaScript:alert(1)"), "#");
  assert.equal(safeLink("not a link"), "#");
});
test("safeMerge() merges deeply", () => {
  assert.deepEqual(safeMerge({ a: { b: 1 } }, { a: { c: 2 }, d: 3 }), { a: { b: 1, c: 2 }, d: 3 });
});
test("safeMerge() skips __proto__ and constructor", () => {
  const target = {};
  safeMerge(target, JSON.parse('{"__proto__": {"polluted": true}}'));
  safeMerge(target, JSON.parse('{"constructor": {"prototype": {"polluted": true}}}'));
  assert.equal(target.polluted, undefined);
  assert.equal({}.polluted, undefined);
});
test("sameToken() compares safely", () => {
  assert.equal(sameToken("abc-123", "abc-123"), true);
  assert.equal(sameToken("abc-123", "abc-124"), false);
  assert.equal(sameToken("abc", "abc-123"), false);
  assert.match(sameToken.toString(), /timingSafeEqual\(/, "sameToken() does not use timingSafeEqual");
});
