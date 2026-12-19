// Checks exercise 11. Run: node check.js   (checks starter.js)
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { load } from "../_check.js";

const { lastText, describe, byId } = await load(import.meta.url);

test("lastText() gives the last text", () => {
  assert.equal(lastText([{ role: "user", text: "Hi" }, { role: "model", text: "Hello" }]), "Hello");
});
test('lastText([]) is ""', () => {
  assert.equal(lastText([]), "");
});
test("describe() handles both kinds of reply", () => {
  assert.equal(describe({ type: "text", text: "Hi" }), "Hi");
  assert.equal(describe({ type: "tool", name: "weather" }), "call weather");
});
test("byId() finds the item", () => {
  assert.deepEqual(byId([{ id: "a", name: "Ali" }, { id: "b", name: "Sara" }], "b"), { id: "b", name: "Sara" });
});
test("tsc finds no type errors in the file", () => {
  const tsc = fileURLToPath(new URL("../../node_modules/typescript/bin/tsc", import.meta.url));
  assert.ok(existsSync(tsc), "TypeScript is not installed: run npm install in the course folder first");
  const flags = ["--noEmit", "--allowJs", "--checkJs", "--strict", "--skipLibCheck"];
  const options = ["--target", "es2024", "--module", "nodenext", "--lib", "es2024"];
  const r = spawnSync(process.execPath, [tsc, ...flags, ...options, process.env.CHECK_TARGET], { encoding: "utf8" });
  const first = r.stdout.split("\n").find((line) => line.includes("error TS"));
  assert.equal(r.status, 0, `tsc: ${first?.replace(/^.*?\(/, "(")}`);
});
