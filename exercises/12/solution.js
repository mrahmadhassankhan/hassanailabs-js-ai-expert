// Exercise 12: build tools. Run: node check.js solution.js
import { createHash } from "node:crypto";
import js from "@eslint/js";

// 1. publicEnv(env) keeps only the values a browser may see: the keys that start with "VITE_".
export function publicEnv(env) {
  const entries = Object.entries(env).filter(([key]) => key.startsWith("VITE_"));
  return Object.fromEntries(entries);
}

// 2. hashedName(file, content) puts the first 8 hex characters of the SHA-256 of the content
//    before the extension: hashedName("main.js", "x") gives "main-2d711642.js".
export function hashedName(file, content) {
  const hash = createHash("sha256").update(content).digest("hex").slice(0, 8);
  const dot = file.lastIndexOf(".");
  return `${file.slice(0, dot)}-${hash}${file.slice(dot)}`;
}

// 3. lintConfig() returns an ESLint flat config: the recommended rules, plus eqeqeq as an error.
export function lintConfig() {
  return [js.configs.recommended, { rules: { eqeqeq: "error" } }];
}
