// Checks exercise 12. Run: node check.js   (checks starter.js)
import { test } from "node:test";
import assert from "node:assert/strict";
import { ESLint } from "eslint";
import { load } from "../_check.js";

const { publicEnv, hashedName, lintConfig } = await load(import.meta.url);

test("publicEnv() keeps only VITE_ values", () => {
  const env = { VITE_MODEL: "gemini", SECRET_KEY: "abc", PATH: "/usr/bin" };
  assert.deepEqual(publicEnv(env), { VITE_MODEL: "gemini" });
});
test("hashedName() puts the hash before the extension", () => {
  assert.equal(hashedName("main.js", "x"), "main-2d711642.js");
  assert.equal(hashedName("app.min.css", "x"), "app.min-2d711642.css");
});
test("lintConfig() finds the three problems", async () => {
  const eslint = new ESLint({ overrideConfigFile: true, overrideConfig: lintConfig() });
  const [result] = await eslint.lintText("let unused = 1;\nexport const same = x == 1;\n", { filePath: "test.js" });
  const rules = result.messages.map((message) => message.ruleId).sort();
  assert.deepEqual(rules, ["eqeqeq", "no-undef", "no-unused-vars"]);
});
